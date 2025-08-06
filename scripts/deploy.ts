import { ethers } from "hardhat";

async function main() {
  console.log("Deploying JournalToken contract...");

  const JournalToken = await ethers.getContractFactory("JournalToken");
  const journalToken = await JournalToken.deploy();

  await journalToken.waitForDeployment();

  const address = await journalToken.getAddress();
  console.log("JournalToken deployed to:", address);

  // Log contract details
  console.log("\nContract Details:");
  console.log("Name:", await journalToken.name());
  console.log("Symbol:", await journalToken.symbol());
  console.log("Decimals:", await journalToken.decimals());
  console.log("Total Supply:", ethers.formatEther(await journalToken.totalSupply()));
  console.log("Owner:", await journalToken.owner());

  console.log("\nDeployment completed successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  }); 