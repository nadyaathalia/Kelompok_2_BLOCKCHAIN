const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const networkName = hre.network.name;
  const chainId = Number(hre.network.config.chainId);

  console.log(`Memulai deployment EVotingInventaris ke ${networkName} (chainId: ${chainId})...`);

  const ContractFactory =
    await hre.ethers.getContractFactory("EVotingInventaris");

  // Constructor tidak membutuhkan argumen
  const contract = await ContractFactory.deploy();
  await contract.waitForDeployment();

  const contractAddress = await contract.getAddress();
  const deployTx = contract.deploymentTransaction();
  const txHash = deployTx ? deployTx.hash : null;

  console.log("Deployment berhasil!");
  console.log("Alamat kontrak:", contractAddress);
  if (txHash) {
    console.log("Transaction hash:", txHash);
  }

  // Simpan alamat kontrak ke deployment.json sesuai network aktif
  const deploymentData = {
    contractName: "EVotingInventaris",
    address: contractAddress,
    txHash,
    network: networkName,
    chainId,
  };

  const deploymentPath = path.join(
    __dirname,
    "..",
    "deployment.json"
  );

  fs.writeFileSync(
    deploymentPath,
    JSON.stringify(deploymentData, null, 2)
  );

  console.log("Alamat kontrak disimpan ke deployment.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});