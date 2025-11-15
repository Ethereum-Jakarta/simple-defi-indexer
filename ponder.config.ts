import { createConfig } from "ponder";
import { http } from "viem";
import { SimpleDEXAbi } from "./abis/SimpleDEXAbi";
import { ERC20Abi } from "./abis/ERC20Abi";

export default createConfig({
  database: {
    kind: "pglite", // atau "postgres"
  },

  chains: {
    liskSepolia: {
      id: 4202,
      rpc: http(
        process.env.PONDER_RPC_URL_4202 || "https://rpc.sepolia-api.lisk.com"
      ),
      pollingInterval: 5_000,
      maxRequestsPerSecond: 50,
    },
  },

  contracts: {
    SimpleDEX: {
      chain: "liskSepolia",
      abi: SimpleDEXAbi,
      address: process.env.SIMPLE_DEX_ADDRESS as `0x${string}`,
      startBlock: 28938350,
    },
    CampusCoin: {
      chain: "liskSepolia",
      abi: ERC20Abi,
      address: process.env.CAMP_TOKEN_ADDRESS as `0x${string}`,
      startBlock: 28938350,
    },
    MockUSDC: {
      chain: "liskSepolia",
      abi: ERC20Abi,
      address: process.env.USDC_TOKEN_ADDRESS as `0x${string}`,
      startBlock: 28938350,
    },
  },
});