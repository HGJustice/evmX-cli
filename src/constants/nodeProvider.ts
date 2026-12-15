import { createPublicClient, http } from "viem";
import { createWalletClient } from "viem";
import { privateKeyToAccount } from "viem/accounts";

export const blockchainClient = createPublicClient({
  transport: http(process.env.CHAIN_RPC_URL),
});

// const account = privateKeyToAccount(`0x${process.env.ETH_PRIVATE_KEY}`);

// export const walletClient = createWalletClient({
//   account,
//   transport: http(process.env.CHAIN_RPC_URL),
// });
