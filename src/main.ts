import { intro, outro, select } from "@clack/prompts";
import { readSmartContract } from "./lib/web3Functions";
import { readABI } from "./lib/fileFunctions";
import {
  getSmartContractAddress,
  getSmartContractName,
  selectSmartContractFunction,
  getFunctionArguments,
} from "./lib/promptFunctions";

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

switch (job) {
  case "deploy":
    console.log("deployyyy");
    break;
  case "write":
    console.log("writeeeee");
    break;
  case "read": {
    const smartContractAddress = await getSmartContractAddress();
    const smartContractName = await getSmartContractName();

    const listFunctions = readABI(smartContractName, false);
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

outro("Thats all folks...");
