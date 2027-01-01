import { cancel, intro, outro, select } from "@clack/prompts";
import {
  deploySmartContract,
  readSmartContract,
  writeSmartContract,
} from "./lib/web3Functions";
import { readABI } from "./lib/fileFunctions";
import {
  getSmartContractAddress,
  getSmartContractName,
  selectSmartContractFunction,
  getFunctionArguments,
} from "./lib/promptFunctions";
import { ABINotFoundError } from "./lib/errors";
import { BaseError } from "viem";

intro("evmX: EVM toolkit");

const job = await select({
  message: "What would you like to do?",
  options: [
    {
      value: "deploy",
      label: "Deploy",
      hint: "deploy a solidity smart contract",
    },
    {
      value: "write",
      label: "Write",
      hint: "write to a solidity smart contract",
    },
    { value: "read", label: "Read", hint: "call a solidity view function" },
  ],
});

try {
  switch (job) {
    case "deploy": {
      const smartContractName = await getSmartContractName();
      const deployResult = await deploySmartContract(smartContractName);
      console.log(deployResult);
      break;
    }
    case "write": {
      const smartContractAddress = await getSmartContractAddress();
      const smartContractName = await getSmartContractName();

      const listFunctions = readABI(smartContractName, "WRITE");
      const [selectedFunction, functionName] =
        await selectSmartContractFunction(listFunctions);

      const args = await getFunctionArguments(selectedFunction);
      const writeResult = await writeSmartContract(
        smartContractAddress,
        smartContractName,
        functionName,
        args,
      );
      console.log(writeResult);
      break;
    }

    case "read": {
      const smartContractAddress = await getSmartContractAddress();
      const smartContractName = await getSmartContractName();

      const listFunctions = readABI(smartContractName, "READ");
      const [selectedFunction, functionName] =
        await selectSmartContractFunction(listFunctions);

      const args = await getFunctionArguments(selectedFunction);
      const readResult = await readSmartContract(
        smartContractAddress,
        smartContractName,
        functionName,
        args,
      );
      console.log(readResult);
      break;
    }
  }
} catch (error) {
  if (error instanceof ABINotFoundError) {
    cancel(error.message);
  } else if (error instanceof BaseError) {
    cancel(error.shortMessage);
  } else {
    throw error;
  }
}

outro("Thats all folks...");
