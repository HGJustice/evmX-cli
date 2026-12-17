export interface ABIFunction {
  functionName: string;
  functionParameters: [string, string][];
  functionReturnType: string[];
  functionStructReturnType: [string, string][];
}
