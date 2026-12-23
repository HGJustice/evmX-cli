import { blockchainClient, walletClient } from "../constants/nodeProvider";
import { loadABI } from "./fileFunctions";
import type { Address } from "viem";

export async function readSmartContract(
  contractAddress: Address,
  contractName: string,
  functionName: string,
  args: unknown[],
): Promise<unknown> {
  const abi = loadABI(contractName);

  return await blockchainClient.readContract({
    address: contractAddress,
    abi,
    functionName,
    args,
  });
}

export async function writeSmartContract(
  contractAddress: Address,
  contractName: string,
  functionName: string,
  args: unknown[],
): Promise<unknown> {
  const abi = loadABI(contractName);

  return await walletClient.writeContract({
    address: contractAddress,
    abi,
    functionName,
    args,
    chain: null,
  });
}
