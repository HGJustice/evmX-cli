import * as fs from "fs";
import type { ABIFunction } from "../types/ABIFunction";
import { text } from "@clack/prompts";

export function loadABI(contractName: string): any[] {
  const filePath = `src/out/${contractName}.sol/${contractName}.json`;
  const loadedConfig = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(loadedConfig)["abi"];
}

export function readABI(contractName: string, write: boolean): ABIFunction[] {
  const abi = loadABI(contractName);
  const functions: ABIFunction[] = [];

  for (const item of abi) {
    if (item["type"] == "function") {
      const parameters: [string, string][] = [];
      const structReturn: [string, string][] = [];
      const returnTypes: string[] = [];

      const functionName = item["name"];
      const functionMutability = item["stateMutability"];
      const inputs = item["inputs"];
      const outputs = item["outputs"];
      const structComponents = item["components"];

      for (const input of inputs) {
        const paramName: string = input["name"];
        const paramType: string = input["type"];
        parameters.push([paramName, paramType]);
      }

      for (const output of outputs) {
        const returnType: string = output["type"];
        returnTypes.push(returnType);

        if (returnType.startsWith("tuple")) {
          for (const component of output["components"]) {
            const componenetName: string = component["name"];
            const componentType: string = component["type"];
            structReturn.push([componenetName, componentType]);
          }
        }
      }

      const filter1 = write ? "nonpayable" : "view";
      const filter2 = write ? "payable" : "pure";

      if (functionMutability == filter1 || functionMutability == filter2) {
        const func: ABIFunction = {
          functionName,
          functionParameters: parameters,
          functionReturnType: returnTypes,
          functionStructReturnType: structReturn,
        };
        functions.push(func);
      }
    }
  }
  return functions;
}

export async function getFunctionArguments(
  abiFunction: ABIFunction,
): Promise<string[]> {
  const userInput: string[] = [];

  for (const [paramName, paramType] of abiFunction.functionParameters) {
    const userValue = await text({
      message: `Enter values for ${paramName} ${paramType}`,
      validate(value: any) {
        if (value.length === 0) return `Function arugments cannot be empty`;
      },
    });
    userInput.push(String(userValue));
  }

  return userInput;
}
