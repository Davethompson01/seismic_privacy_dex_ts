// import { useState, useEffect } from "react";
// import { MdOutlineKeyboardArrowDown } from "react-icons/md";
// import { FaPlus } from "react-icons/fa";
// import { CgArrowsExchangeAltV } from "react-icons/cg";
// import { CiSettings } from "react-icons/ci";
// import { GiCancel } from "react-icons/gi";
// import { useAccount } from "wagmi";
// import { formatUnits } from "viem";

// import wallet from "../config/wallet";
// import { TOKEN_LIST } from "./Tokenlist";
// import type { TokenWithBalance } from "./Tokenlist";

// const Swap = () => {
//   const { address, isConnected } = useAccount();

//   const [open, setOpen] = useState(false);
//   const [slippage, setSlippage] = useState<number | "custom">(1);

//   const [fromValue, setFromValue] = useState("");
//   const [toValue, setToValue] = useState("");

//   const [tokens, setTokens] = useState<TokenWithBalance[]>([]);
//   const [fromToken, setFromToken] = useState<TokenWithBalance | null>(null);
//   const [toToken, setToToken] = useState<TokenWithBalance | null>(null);

//   const [warning, setWarning] = useState("");

//   // ============================
//   // FETCH TOKEN BALANCES
//   // ============================
//   useEffect(() => {
//     if (!isConnected || !address) return;

//     const fetchBalances = async () => {
//       try {
//         const balances: TokenWithBalance[] = [];

//         for (const token of TOKEN_LIST) {
//           // Native token
//           if (token.address === "0x0000000000000000000000000000000000000000") {
//             const bal = await wallet.getBalance({ address });

//             balances.push({
//               ...token,
//               balance: Number(formatUnits(bal, token.decimals)),
//             });
//           } else {
//             // ERC20
//             const bal = await wallet.readContract({
//               address: token.address,
//               abi: [
//                 {
//                   name: "balanceOf",
//                   type: "function",
//                   stateMutability: "view",
//                   inputs: [{ name: "owner", type: "address" }],
//                   outputs: [{ type: "uint256" }],
//                 },
//               ],
//               functionName: "balanceOf",
//               args: [address],
//             });

//             balances.push({
//               ...token,
//               balance: Number(formatUnits(bal as bigint, token.decimals)),
//             });
//           }
//         }

//         balances.sort((a, b) => b.balance - a.balance);

//         setTokens(balances);
//         setFromToken(balances[0]);
//         setToToken(balances[1] ?? balances[0]);
//       } catch (err) {
//         console.error("Balance fetch error:", err);
//       }
//     };

//     fetchBalances();
//   }, [isConnected, address]);

//   // ============================
//   // VALIDATION
//   // ============================
//   useEffect(() => {
//     if (!fromToken) return;

//     const amount = Number(fromValue);

//     if (amount > fromToken.balance) {
//       setWarning("Insufficient Balance");
//     } else if (amount > 0 && amount < 0.0001) {
//       setWarning("Amount too low");
//     } else {
//       setWarning("");
//     }

//     setToValue(fromValue);
//   }, [fromValue, fromToken]);

//   // ============================
//   // HELPERS
//   // ============================
//   const handleMax = () => {
//     if (fromToken) setFromValue(fromToken.balance.toString());
//   };

//   const handleSwapTokens = () => {
//     if (!fromToken || !toToken) return;

//     setFromToken(toToken);
//     setToToken(fromToken);
//     setFromValue(toValue);
//     setToValue(fromValue);
//   };

//   // ============================
//   // UI
//   // ============================
//   return (
//     <div className="min-h-screen bg-[#131315] flex items-center justify-center px-4">
//       <div className="w-full max-w-md bg-[#1f1f20] border border-[#28282a] rounded-xl p-4 space-y-4 text-[#b1a9ae]">
//         {/* SETTINGS */}
//         <div className="relative flex justify-end">
//           <button
//             onClick={() => setOpen(!open)}
//             className="text-[#cd97b0] hover:opacity-80 transition"
//           >
//             <CiSettings size={22} />
//           </button>

//           <div
//             className={`absolute top-8 right-0 w-72 rounded-xl bg-[#131315] border border-[#cd97b0]/20
//             transform transition-all duration-300
//             ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
//           >
//             <div className="flex justify-between px-4 py-3 border-b border-[#cd97b0]/20">
//               <h1 className="text-white text-sm font-semibold">
//                 Trade Settings
//               </h1>
//               <GiCancel
//                 onClick={() => setOpen(false)}
//                 className="cursor-pointer text-[#cd97b0]"
//               />
//             </div>

//             <div className="px-4 py-3 flex justify-between text-sm">
//               <span>Slippage Tolerance</span>
//               <span className="text-[#cd97b0]">
//                 {slippage === "custom" ? "Custom" : `${slippage}%`}
//               </span>
//             </div>

//             <div className="px-4 pb-4 grid grid-cols-4 gap-2">
//               {[0.1, 0.5, 1, 3].map((v) => (
//                 <button
//                   key={v}
//                   onClick={() => setSlippage(v)}
//                   className={`rounded-lg border py-1 text-sm transition
//                     ${
//                       slippage === v
//                         ? "bg-[#cd97b0]/20 border-[#cd97b0] text-[#cd97b0]"
//                         : "border-[#cd97b0]/30 hover:bg-[#cd97b0]/10"
//                     }`}
//                 >
//                   {v}%
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* FROM */}
//         <div className="bg-[#18181a] p-4 rounded-xl border border-[#28282a]">
//           <div className="flex justify-between text-sm mb-2">
//             <span>From</span>
//             {fromToken && (
//               <span>
//                 Balance: {fromToken.balance.toFixed(4)} {fromToken.ticker}
//               </span>
//             )}
//           </div>

//           <div className="flex justify-between items-center">
//             <input
//               value={fromValue}
//               onChange={(e) => setFromValue(e.target.value)}
//               placeholder="0.0"
//               type="number"
//               className="bg-transparent text-2xl outline-none w-2/3"
//             />

//             {fromToken && (
//               <button className="flex items-center gap-2 bg-[#2a2a2d] px-3 py-1.5 rounded-lg">
//                 <img src={fromToken.image} className="w-5 h-5" />
//                 {fromToken.ticker}
//                 <MdOutlineKeyboardArrowDown />
//               </button>
//             )}
//           </div>

//           {warning && <p className="text-red-500 text-xs mt-1">{warning}</p>}

//           <div className="flex justify-between mt-2 text-sm">
//             <span>~$0.00</span>
//             <button
//               onClick={handleMax}
//               className="text-[#cd97b0] bg-[#42363e] px-2 py-1 rounded-md text-xs"
//             >
//               MAX
//             </button>
//           </div>
//         </div>

//         {/* SWAP */}
//         <div className="flex justify-center">
//           <button
//             onClick={handleSwapTokens}
//             className="w-10 h-10 rounded-full border border-[#28282a]"
//           >
//             <CgArrowsExchangeAltV />
//           </button>
//         </div>

//         {/* TO */}
//         <div className="bg-[#18181a] p-4 rounded-xl border border-[#28282a]">
//           <div className="flex justify-between text-sm mb-2">
//             <span>To</span>
//             {toToken && (
//               <span>
//                 Balance: {toToken.balance.toFixed(4)} {toToken.ticker}
//               </span>
//             )}
//           </div>

//           <div className="flex justify-between items-center">
//             <input
//               value={toValue}
//               disabled
//               className="bg-transparent text-2xl opacity-50 outline-none w-2/3"
//             />

//             {toToken && (
//               <button className="flex items-center gap-2 bg-[#2a2a2d] px-3 py-1.5 rounded-lg">
//                 <img src={toToken.image} className="w-5 h-5" />
//                 {toToken.ticker}
//               </button>
//             )}
//           </div>
//         </div>

//         <button
//           disabled={!!warning}
//           className={`w-full py-3 rounded-xl font-semibold ${
//             warning ? "bg-gray-600" : "bg-[#876878] hover:opacity-90"
//           }`}
//         >
//           Swap
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Swap;
