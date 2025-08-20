import React, {
  useState,
  useContext,
  createContext,
  useEffect,
  use,
} from "react";
import { ethers } from "ethers";
import Web3Modal from "web3modal";

import {
  CheckIfWalletIsConnected,
  connectWallet,
  connectingWithContract,
  getBalance,
  connectingNativeTokenContract,
} from "../Utils/index";
import { ERC20GeneratorABI, ERC20GeneratorBytecode } from "./constants";

const StateContext = createContext();

export const StateContextProvider = ({ children }) => {
  const [address, setAddress] = useState("");
  const [getAllERC20TokenListed, setGetAllERC20TokenListed] = useState([]);
  const [getUserERC20Tokens, setGetUserERC20Tokens] = useState([]);
  const [getAllDonations, setGetAllDonations] = useState([]);
  const [fee, setFee] = useState();
  const [balance, setBalance] = useState();
  const [mainBalance, setMainBalance] = useState();
  const [nativeToken, setNativeToken] = useState();

  const fetchInitialData = async () => {
    try {
      const account = await CheckIfWalletIsConnected();
      const balance = await getBalance();

      setBalance(ethers.utils.formatEther(balance.toString()));
      setAddress(account);

      const netiveContract = await connectingNativeTokenContract();

      if (account) {
        const nativeBalance = await netiveContract.balanceOf(account);
        const nativeName = await netiveContract.name();
        const nativeSymbol = await netiveContract.symbol();
        const nativeDecimals = await netiveContract.decimals();
        const nativeTotalSupply = await netiveContract.totalSupply();
        const nativeTokenAddress = netiveContract.address;

        const nativeToken = {
          balance: ethers.utils.formatUnits(nativeBalance.toString(), "ether"),
          name: nativeName,
          address: nativeTokenAddress,
          symbol: nativeSymbol,
          decimals: nativeDecimals,
          totalSupply: ethers.utils.formatUnits(
            nativeTotalSupply.toString(),
            "ether"
          ),
        };

        setNativeToken(nativeToken);
      }

      const lookUpContract = await connectingWithContract();

      if (account == 0x5a680fe629d4c6b468d49b27bf6d803536845b21) {
        const contractBalance = await lookUpContract.getContractBalance();
        const mainBal = ethers.utils.formatUnits(
          contractBalance.toString(),
          "ether"
        );

        setMainBalance(mainBal);
      }

      const getAllERC20TokenListed =
        await lookUpContract.getAllERC20TokenListed();

      const parsedToken = getAllERC20TokenListed.map((ERC20Token, i) => ({
        tokenID: ERC20Token.tokenID.toNumber(),
        owner: ERC20Token.owner,
        tokenSupply: ERC20Token.tokenSupply,
        tokenName: ERC20Token.tokenName,
        tokenSymbol: ERC20Token.tokenSymbol,
        tokenAddress: ERC20Token.tokenAddress,
        tokenTransactionHash: ERC20Token.tokenTransactionHash,
        tokenCreatedDate: ERC20Token.tokenCreatedDate,
      }));

      setGetAllERC20TokenListed(parsedToken);

      if (account) {
        const getUserERC20Tokens = await lookUpContract.getUserERC20Tokens(
          account
        );

        const parsedUserTokens = getUserERC20Tokens.map((ERC20Token, i) => ({
          tokenID: ERC20Token.tokenID.toNumber(),
          owner: ERC20Token.owner,
          tokenSupply: ERC20Token.tokenSupply,
          tokenName: ERC20Token.tokenName,
          tokenSymbol: ERC20Token.tokenSymbol,
          tokenAddress: ERC20Token.tokenAddress,
          tokenTransactionHash: ERC20Token.tokenTransactionHash,
          tokenCreatedDate: ERC20Token.tokenCreatedDate,
        }));
        setGetUserERC20Tokens(parsedUserTokens);
      }

      const listingPrice = await lookUpContract.getERC20TokenListingPrice();
      const price = ethers.utils.formatEther(listingPrice.toString());
      setFee(price);

      const getAllDonation = await lookUpContract.getAllDonation();

      const parsedDonation = getAllDonation.map((donation, i) => ({
        donationID: donation.donationID.toNumber(),
        donor: donation.donor,
        fund: ethers.utils.formatUnits(donation.fund.toString(), "ether"),
      }));

      setGetAllDonations(parsedDonation);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const _deployContract = async (Signer, account, name, symbol, supply) => {
    try {
      const factory = new ethers.ContractFactory(
        ERC20GeneratorABI,
        ERC20GeneratorBytecode,
        Signer
      );

      const totalSupply = Number(supply);
      const _initialSupply = ethers.utils.parseEther(
        totalSupply.toString(),
        "ether"
      );

      let contract = await factory.deploy(_initialSupply, name, symbol);

      const transaction = await contract.deployed();

      const today = Date.now();
      let date = new Date(today);

      const _tokenCreatedData = date.toLocaleDateString("en-US");

      if (contract.address) {
        await _createERC20Token(
          account,
          supply.toString(),
          name,
          symbol,
          contract.address,
          transaction.deployTransaction.hash,
          _tokenCreatedData
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  const _createERC20Token = async (
    _owner,
    _tokenSupply,
    _tokenName,
    _tokenSymbol,
    _tokenAddress,
    _tokenTransactionHash,
    _tokenCreatedDate
  ) => {
    try {
      const contract = await connectingWithContract();

      const listingPrice = await contract.getERC20TokenListingPrice();

      const transaction = await contract.createERC20Token(
        _owner,
        _tokenSupply,
        _tokenName,
        _tokenSymbol,
        _tokenAddress,
        _tokenTransactionHash,
        _tokenCreatedDate,
        {
          value: listingPrice.toString(),
        }
      );

      await transaction.wait();
      console.log(transaction);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  const createERC20 = async (token) => {
    const { name, symbol, supply } = token;

    try {
      if (!name || !symbol || !supply) {
        console.log(token);
      } else {
        const account = await CheckIfWalletIsConnected();

        const web3modal = new Web3Modal();
        const connection = await web3modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();

        await _deployContract(signer, account, name, symbol, supply);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const widthrawFund = async () => {
    try {
      const contract = await connectingWithContract();
      const widthdraw = await contract.withdraw();

      await widthdraw.wait();
      console.log(widthdraw);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  const donateFund = async () => {
    try {
      const donateAmount = ethers.utils.parseEther("1");
      const contract = await connectingWithContract();

      const donate = await contract.donate({
        value: donateAmount.toString(),
      });

      await donate.wait();
      console.log(donate);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  const transferNativeToken = async (token) => {
    try {
      const { address, tokenNo } = token;
      const transferAmount = ethers.utils.parseEther(tokenNo);

      const contract = await connectingNativeTokenContract();
      const transaction = await contract.transfer(address, transferAmount);

      await transaction.wait();
      console.log(transaction);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <StateContext.Provider
      value={{
        createERC20,
        widthrawFund,
        donateFund,
        transferNativeToken,
        getAllERC20TokenListed,
        getUserERC20Tokens,
        getAllDonations,
        fee,
        address,
        balance,
        mainBalance,
        nativeToken,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
