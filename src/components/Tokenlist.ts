// Tokenlist.ts
import { TOKEN_A, TOKEN_B } from "../config/tokens";
import { src20_ABI } from "../config/tokenABI"; // <-- import the actual value

export type TokenWithBalance = {
  address: string;
  ticker: string; // or symbol
  image?: string;
  decimals: number;
  balance: number;
  abi?: any[];
};

export const TOKEN_LIST: TokenWithBalance[] = [
  {
    address: "0x98F9eBe5445fa90579CfCc66E93038954864Ee74",
    ticker: "PDE",
    decimals: 18,
    balance: 0,
    image: "/tokens/PDE.png",
    abi: src20_ABI, // array, good
  },
  {
    address: "0xFb21c8BDe8680910165fB34E9c8656dB1cD8ca09",
    ticker: "USDC",
    decimals: 18,
    balance: 0,
    image: "/tokens/USDC.png",
    abi: src20_ABI,
  },
];
