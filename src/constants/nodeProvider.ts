import { createPublicClient, http } from "viem";
import { createWalletClient } from "viem";
import { privateKeyToAccount } from "viem/accounts";

function requireEnv(name: string): string {
  const env = process.env[name];
  if (!env) {
    console.error(`Missing ${name} in your .env file`);
    process.exit(1);
  }
  return env;
}

const rpcURL = requireEnv("CHAIN_RPC_URL");
const PK = requireEnv("ETH_PRIVATE_KEY");

export const blockchainClient = createPublicClient({
  transport: http(rpcURL),
});

export const account = privateKeyToAccount(`0x${PK}`);

export const walletClient = createWalletClient({
  account,
  transport: http(rpcURL),
});
