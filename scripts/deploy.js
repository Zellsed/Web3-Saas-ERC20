const hre = require("hardhat");

const tokens = (_number) => {
  return hre.ethers.utils.parseUnits(_number.toString(), "ether");
};

async function main() {
  const _tokenName = "ZELLSED";
  const _tokenSymbol = "Z";
  const _initialSupply = tokens(1000);
  const ERC20Generator = await hre.ethers.getContractFactory("ERC20Generator");
  const erc20Generator = await ERC20Generator.deploy(
    _initialSupply,
    _tokenName,
    _tokenSymbol
  );
  await erc20Generator.deployed();
  console.log("ERC20Generator deployed to:", erc20Generator.address);

  const LookUpContract = await hre.ethers.getContractFactory("lookUpContract");
  const lookUpCOntract = await LookUpContract.deploy();
  await lookUpCOntract.deployed();
  console.log("lookUpContract deployed to:", lookUpCOntract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
