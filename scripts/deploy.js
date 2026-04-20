const hre = require("hardhat");

async function main() {
  console.log("Se deployeaza contractul...");

  const Marketplace = await hre.ethers.getContractFactory(
    "MarketplaceSecondHand",
  );
  const marketplace = await Marketplace.deploy();

  await marketplace.deployed();

  console.log("Contract deploiat la adresa:", marketplace.address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
