import erc20Generator from "../artifacts/contracts/ERC20.sol/ERC20Generator.json";
import lookUpContract from "../artifacts/contracts/LookUpContract.sol/lookUpContract.json";

export const ERC20GeneratorAddress =
  "0x5FbDB2315678afecb367f032d93F642f64180aa3";
export const ERC20GeneratorABI = erc20Generator.abi;
export const ERC20GeneratorBytecode = erc20Generator.bytecode;

export const LookUpContractAddress =
  "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
export const LookUpContractABI = lookUpContract.abi;
