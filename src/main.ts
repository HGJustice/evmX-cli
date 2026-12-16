import { intro, outro, select, text } from "@clack/prompts";
import { readSmartContract } from "./lib/web3Functions";
import { getAddress } from "viem";
import { readABI, getFunctionArguments } from "./lib/fileFunctions";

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
    const smartContractAddress = await text({
      message: "Smart Contract address?",
      placeholder: "0x...",
      validate(value: any) {
        if (value.length === 0) return `Address can't be empty`;
      },
    });
    const smartContractName = await text({
      message: "Smart Contract name?",
      placeholder: "MarketplaceContract",
      validate(value: any) {
        if (value.length === 0) return `Contract name can't be empty`;
      },
    });

    const listFunctions = readABI(String(smartContractName), false);

    const functionName = await select({
      message: "Which function?",
      options: listFunctions.map((fn) => ({
        value: fn.functionName,
        label: fn.functionName,
      })),
    });

    const selectedFunction = listFunctions.find(
      (fn) => fn.functionName === functionName,
    )!;

    const args = await getFunctionArguments(selectedFunction);

    const result = await readSmartContract(
      getAddress(String(smartContractAddress)),
      String(smartContractName),
      String(functionName),
      args,
    );
    console.log(result);
    break;
  }
}

outro("Thats all folks...");
//UserManagement
