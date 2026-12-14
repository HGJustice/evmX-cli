import { intro, outro, select } from "@clack/prompts";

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

outro();
