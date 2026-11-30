require("@nomicfoundation/hardhat-ethers");

module.exports = {
  solidity: {
    version: "0.8.28",
    settings: {
      evmVersion: "cancun",
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337,
      gas: 8000000,
    },
  },
};


module.exports = {
  solidity: {
    version: "0.8.28",
    settings: {
      modelChecker: {
        engine: "chc", // Constrained Horn Clauses (paling disarankan)
        targets: [
          "assert",
          "underflow",
          "overflow",
          "divByZero",
          "outOfBounds"
        ],
        timeout: 20000 // Batas waktu verifikasi dalam milidetik
      }
    }
  }
};
