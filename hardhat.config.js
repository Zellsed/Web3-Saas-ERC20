require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */

const NEXT_PUBLIC_ETH_HOLESKY_RPC =
  "https://eth-holesky.g.alchemy.com/v2/XbTCI1sk-nWg_2lJu90LU9FjQS6I94qj";
const NEXT_PUBLIC_PRIVATE_KEY =
  "bab5a6356dd7d87959287261acca67993661aa0256db48a6dfa6d11d37d5e5cb";
module.exports = {
  solidity: "0.8.0",
  defaultNetwork: "hardhat",
  networks: {
    hardhat: {},
    eth_holesky: {
      url: NEXT_PUBLIC_ETH_HOLESKY_RPC,
      accounts: [`0x${NEXT_PUBLIC_PRIVATE_KEY}`],
    },
  },
};
