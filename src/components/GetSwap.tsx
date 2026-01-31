import { useState, useEffect } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { CgArrowsExchangeAltV } from "react-icons/cg";
import { useAccount } from "wagmi";
import type { Account } from "viem";
import type { Address } from "viem";

import { http } from "viem";
import { useShieldedContract, useShieldedWallet } from "seismic-react";
import {
  createShieldedWalletClient,
  seismicDevnet1,
  getShieldedContract,
} from "seismic-viem";

// import { log } from "console";
import { TOKEN_LIST } from "./Tokenlist";
import type { TokenWithBalance } from "./Tokenlist";

const GetSwap = () => {
  const { walletClient } = useShieldedWallet();

  const { address } = useAccount();
  const [wallet, setWallet] = useState<any>(null);

  const [selecting, setSelecting] = useState<"from" | "to" | null>(null);
  const [fromValue, setFromValue] = useState("");
  const [toValue, setToValue] = useState("");

  const [tokens, setTokens] = useState<TokenWithBalance[]>([]);
  const [fromToken, setFromToken] = useState<TokenWithBalance | null>(null);
  const [toToken, setToToken] = useState<TokenWithBalance | null>(null);

  const [warning, setWarning] = useState("");

  useEffect(() => {
    if (!wallet || !address) return; // wait for wallet & address

    const initWallet = async () => {
      try {
        const w = await createShieldedWalletClient({
          chain: seismicDevnet1,
          transport: http("https://gcp-0.seismictest.net/rpc"),
          account: address as unknown as Account,
        });
        setWallet(w);
      } catch (err) {
        console.error("Seismic wallet init error:", err);
      }
    };

    initWallet();
  }, [address]);

  useEffect(() => {
    if (!walletClient) return;

    const fetchBalances = async () => {
      try {
        const updatedTokens = await Promise.all(
          TOKEN_LIST.map(async (token) => {
            if (!token.abi) return { ...token, balance: 0 };

            const contract = useShieldedContract({
              abi: token.abi,
              address: token.address as `0x${string}`,
              client: wallet,
            });

            const rawBalance = await wallet.getBalance(
              token.address as `0x${string}`,
            );

            return {
              ...token,
              balance: Number(rawBalance) / 10 ** token.decimals,
            };
          }),
        );

        updatedTokens.sort((a, b) => b.balance - a.balance);
        setTokens(updatedTokens);
        setFromToken(updatedTokens[0] ?? null);
        setToToken(updatedTokens[1] ?? updatedTokens[0] ?? null);
      } catch (err) {
        console.error("Failed to load token balances:", err);
      }
    };

    fetchBalances();
  }, [walletClient]);

  useEffect(() => {
    if (!walletClient || !address) return;

    const loadBalances = async () => {
      try {
        const updated = await Promise.all(
          TOKEN_LIST.map(async (token) => {
            if (!token.abi) return { ...token, balance: 0 };

            const contract = getShieldedContract({
              abi: token.abi,
              address: token.address as Address,
              client: walletClient,
            });

            const rawBalance = await contract.read.balanceOf({
              args: [address as Address],
            });

            return {
              ...token,
              balance: Number(rawBalance) / 10 ** token.decimals,
            };
          }),
        );

        updated.sort((a, b) => b.balance - a.balance);
        setTokens(updated);
        setFromToken(updated[0] ?? null);
        setToToken(updated[1] ?? updated[0] ?? null);
      } catch (err) {
        console.error("Failed to load token balances:", err);
      }
    };

    loadBalances();
  }, [walletClient, address]);

  useEffect(() => {
    if (!fromToken) return;

    const amount = Number(fromValue);
    if (amount > fromToken.balance) setWarning("Insufficient Balance");
    else if (amount > 0 && amount < 0.0001) setWarning("Amount too low");
    else setWarning("");

    setToValue(fromValue);
  }, [fromValue, fromToken]);

  const handleMax = () =>
    fromToken && setFromValue(fromToken.balance.toString());

  const handleSwapTokens = () => {
    if (!fromToken || !toToken) return;
    setFromToken(toToken);
    setToToken(fromToken);
    setFromValue(toValue);
    setToValue(fromValue);
  };

  return (
    <div className="min-h-screen bg-[#131315] flex items-center justify-center px-4">
      {selecting && (
        <div
          className="fixed inset-0 z-[9999] bg-black/60 flex justify-center items-center pointer-events-auto"
          onClick={() => setSelecting(null)}
        >
          <div
            className="bg-[#1f1f20] w-80 rounded-xl p-4 space-y-2 border border-[#28282a]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-white font-semibold mb-2">Select Token</h2>
            {tokens.map((token) => (
              <button
                key={token.address}
                onClick={() => {
                  selecting === "from"
                    ? setFromToken(token)
                    : setToToken(token);
                  setSelecting(null);
                }}
                className="flex justify-between items-center w-full px-3 py-2 hover:bg-[#2a2a2d] rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <img src={token.image} className="w-5 h-5" />
                  <span>{token.ticker}</span>
                </div>
                <span className="text-sm text-[#cd97b0]">
                  {token.balance?.toFixed(4) ?? "0.0000"}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="w-full max-w-md bg-[#1f1f20] border border-[#28282a] rounded-xl p-4 space-y-4 text-[#b1a9ae]">
        {/* FROM */}
        <div className="bg-[#18181a] p-4 rounded-xl border border-[#28282a]">
          <div className="flex justify-between text-sm mb-2">
            <span>From</span>
            {fromToken && (
              <span>
                Balance: {fromToken.balance.toFixed(4)} {fromToken.ticker}
              </span>
            )}
          </div>
          <div className="flex justify-between items-center">
            <input
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value)}
              placeholder="0.0"
              type="number"
              className="bg-transparent text-2xl outline-none w-2/3"
            />
            <button
              onClick={() => setSelecting("from")}
              className="flex items-center gap-2 bg-[#2a2a2d] px-3 py-1.5 rounded-lg hover:bg-[#353538]"
            >
              {fromToken ? (
                <>
                  <img src={fromToken.image} className="w-5 h-5" />
                  <span>{fromToken.ticker}</span>
                </>
              ) : (
                <span>Select token</span>
              )}
              <MdOutlineKeyboardArrowDown />
            </button>
          </div>
          {warning && <p className="text-red-500 text-xs mt-1">{warning}</p>}
          <div className="flex justify-between mt-2 text-sm">
            <span>~$0.00</span>
            <button
              onClick={handleMax}
              className="text-[#cd97b0] bg-[#42363e] px-2 py-1 rounded-md text-xs"
            >
              MAX
            </button>
          </div>
        </div>

        {/* SWAP */}
        <div className="flex justify-center">
          <button
            onClick={handleSwapTokens}
            className="w-10 h-10 rounded-full border border-[#28282a]"
          >
            <CgArrowsExchangeAltV />
          </button>
        </div>

        {/* TO */}
        <div className="bg-[#18181a] p-4 rounded-xl border border-[#28282a]">
          <div className="flex justify-between text-sm mb-2">
            <span>To</span>
            {toToken && (
              <span>
                Balance: {toToken.balance.toFixed(4)} {toToken.ticker}
              </span>
            )}
          </div>
          <div className="flex justify-between items-center">
            <input
              value={toValue}
              disabled
              className="bg-transparent text-2xl opacity-50 outline-none w-2/3"
            />
            {toToken && (
              <button
                onClick={() => setSelecting("to")}
                className="flex items-center gap-2 bg-[#2a2a2d] px-3 py-1.5 rounded-lg hover:bg-[#353538]"
              >
                <img src={toToken.image} className="w-5 h-5" />
                <span>{toToken.ticker}</span>
                <MdOutlineKeyboardArrowDown />
              </button>
            )}
          </div>
        </div>

        <button
          disabled={!!warning}
          className={`w-full py-3 rounded-xl font-semibold ${warning ? "bg-gray-600" : "bg-[#876878] hover:opacity-90"}`}
        >
          Swap
        </button>
      </div>
    </div>
  );
};

export default GetSwap;
