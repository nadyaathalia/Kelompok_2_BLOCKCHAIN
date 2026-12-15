require("dotenv").config();
require("@nomicfoundation/hardhat-ethers");

module.exports = {
  solidity: {
    version: "0.8.28", // Sesuaikan dengan pragma di file .sol proyekmu
    settings: {
      evmVersion: "cancun",
      optimizer: {
        enabled: true,
        runs: 200,
      },
      modelChecker: {
        engine: "chc", // Constrained Horn Clauses (paling disarankan)
        targets: [
          "assert",
          "underflow",
          "overflow",
          "divByZero",
          "outOfBounds",
        ],
        timeout: 20000, // Batas waktu verifikasi dalam milidetik
      },
    },
  },
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337,
      gas: 8000000
    },

    ...(process.env.SEPOLIA_RPC_URL
      ? {
          sepolia: {
            url: process.env.SEPOLIA_RPC_URL,
            chainId: 11155111,
            accounts: process.env.DEPLOYER_PRIVATE_KEY
              ? [process.env.DEPLOYER_PRIVATE_KEY]
              : []
          }
        }
    : {})
  }
};