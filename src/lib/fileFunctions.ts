import * as fs from "fs";
import type { ABIFunction } from "../types/ABIFunction";
import { ABINotFoundError, BytecodeNotFoundError } from "./errors";

type SmartContractAction = "WRITE" | "READ";

type FileAction = "ABI" | "BYTECODE";

export function loadABI(contractName: string): any[] {
  const filePath = `src/out/${contractName}.sol/${contractName}.json`;
  if (!fs.existsSync(filePath)) {
    throw new ABINotFoundError(`File path ${filePath} does not exisit`);
  }
  return JSON.parse(fs.readFileSync(filePath, "utf-8"))["abi"];
}

export function loadBytecode(contractName: string) {
  const filePath = `src/out/${contractName}.sol/${contractName}.json`;
  if (!fs.existsSync(filePath)) {
    throw new BytecodeNotFoundError(`File path ${filePath} does not exisit`);
  }
  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"))["bytecode"];
  return data["object"];
}

export function readABI(
  contractName: string,
  action: SmartContractAction,
): ABIFunction[] {
  const abi = loadABI(contractName);
  const functions: ABIFunction[] = [];

  for (const item of abi) {
    if (item["type"] === "function") {
      const parameters: [string, string][] = [];
      const structReturn: [string, string][] = [];
      const returnTypes: string[] = [];

      const functionName = item["name"];
      const functionMutability = item["stateMutability"];
      const inputs = item["inputs"];
      const outputs = item["outputs"];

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
      const filter1 = action === "WRITE" ? "nonpayable" : "view";
      const filter2 = action === "WRITE" ? "payable" : "pure";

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
