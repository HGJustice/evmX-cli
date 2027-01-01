import {
  blockchainClient,
  walletClient,
  account,
} from "../constants/nodeProvider";
import { loadABI, loadBytecode } from "./fileFunctions";
import type { Address } from "viem";

export async function deploySmartContract(
  contractName: string,
): Promise<unknown> {
  const abi = loadABI(contractName);
  const bytecode = loadBytecode(contractName);

  return await walletClient.deployContract({
    abi,
    account,
    bytecode,
    chain: null,
  });
}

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
