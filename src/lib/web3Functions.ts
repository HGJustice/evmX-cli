import { blockchainClient } from "../constants/nodeProvider";
import { loadABI } from "./fileFunctions";
import type { Address } from "viem";

export async function readSmartContract(
  contractAddress: Address,
  contractName: string,
  functionName: string,
): Promise<string> {
  const abi = loadABI(contractName);

  const result = await blockchainClient.readContract({
    address: contractAddress,
    abi,
    functionName,
    args: [],
  });

  return String(result);
}

export function writeSmartContract(
  contractAddress: Address,
  contractName: string,
  functionName: string,
) {
  const abi = loadABI(contractName);
}
