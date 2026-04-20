const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("Se deployeaza contractul...");

  const Marketplace = await hre.ethers.getContractFactory(
    "MarketplaceSecondHand",
  );
  const marketplace = await Marketplace.deploy();
  await marketplace.deployed();

  const adresa = marketplace.address;
  console.log("Contract deploiat la adresa:", adresa);

  // Citeste contractConfig.js
  const configPath = path.join(__dirname, "../frontend/src/contractConfig.js");
  let config = fs.readFileSync(configPath, "utf8");

  // Inlocuieste adresa veche cu cea noua
  config = config.replace(
    /export const CONTRACT_ADDRESS = ".*"/,
    `export const CONTRACT_ADDRESS = "${adresa}"`,
  );

  // Scrie inapoi
  fs.writeFileSync(configPath, config);
  console.log("✅ contractConfig.js actualizat automat!");

  // Actualizeaza si addMockData.js
  const mockPath = path.join(__dirname, "addMockData.js");
  let mock = fs.readFileSync(mockPath, "utf8");
  mock = mock.replace(
    /const CONTRACT_ADDRESS = ".*"/,
    `const CONTRACT_ADDRESS = "${adresa}"`,
  );
  fs.writeFileSync(mockPath, mock);
  console.log("✅ addMockData.js actualizat automat!");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
