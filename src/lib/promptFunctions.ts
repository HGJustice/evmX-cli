import { select, text, isCancel, cancel } from "@clack/prompts";
import { getAddress, isAddress, type Address } from "viem";
import type { ABIFunction } from "../types/ABIFunction";

export async function getSmartContractAddress(): Promise<Address> {
  const smartContractAddress = await text({
    message: "Smart Contract address?",
    placeholder: "0x...",
    validate(value: any) {
      if (!value || !isAddress(value)) return "Enter valid ethereum address";
    },
  });

  if (isCancel(smartContractAddress)) {
    cancel("Smart contract address arguments phase cancelled");
    process.exit(0);
  }
  return getAddress(smartContractAddress);
}

export async function getSmartContractName(): Promise<string> {
  const smartContractName = await text({
    message: "Smart Contract name?",
    placeholder: "MarketplaceContract",
    validate(value: any) {
      if (!value) return `Contract name can't be empty`;
    },
  });

  if (isCancel(smartContractName)) {
    cancel("Smart contract name phase canceled");
    process.exit(0);
  }
  return smartContractName;
}

export async function selectSmartContractFunction(
  listFunctions: ABIFunction[],
): Promise<[ABIFunction, string]> {
  const functionName = await select({
    message: "Which function?",
    options: listFunctions.map((fn) => ({
      value: fn.functionName,
      label: fn.functionName,
    })),
  });

  if (isCancel(functionName)) {
    cancel("Function name phase was cancelled");
    process.exit(0);
  }

  const selectedFunction = listFunctions.find(
    (fn) => fn.functionName === functionName,
  )!;

  return [selectedFunction, functionName];
}

export async function getFunctionArguments(
  abiFunction: ABIFunction,
): Promise<string[]> {
  const userInput: string[] = [];

  for (const [paramName, paramType] of abiFunction.functionParameters) {
    const userValue = await text({
      message: `Enter values for ${paramName} ${paramType}`,
      validate(value: any) {
        if (!value) return `Function arugments cannot be empty`;
      },
    });
    if (isCancel(userValue)) {
      cancel("Function arguments phase cancelled");
      process.exit(0);
    }
    userInput.push(userValue);
  }

  return userInput;
}
