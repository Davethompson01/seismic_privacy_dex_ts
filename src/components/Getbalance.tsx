import React, { useEffect, useState } from "react";
import { useAccount } from "wagmi";

import { createShieldedWalletClient, seismicDevnet1 } from "seismic-viem";
import { http } from "viem";

const MyBalance = () => {
  const { address, isConnected } = useAccount();

  const [wallet, setWallet] = useState<any>(null);
  const [balance, setBalance] = useState<string>("0");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!address) return;

    const initWallet = async () => {
      try {
        const w = await createShieldedWalletClient({
          chain: seismicDevnet1,
          transport: http("https://gcp-0.seismictest.net/rpc"),
          account: address,
        });

        setWallet(w);
      } catch (err: any) {
        console.error("Seismic wallet init error:", err);
        setError("Failed to initialize Seismic wallet");
      }
    };

    initWallet();
  }, [address]);

  useEffect(() => {
    if (!wallet || !address) return;

    let mounted = true;

    const fetchBalance = async () => {
      setLoading(true);
      try {
        const b = await wallet.getBalance({ address });
        if (mounted) setBalance(b.toString());
      } catch (err: any) {
        console.error("Balance fetch error:", err);
        if (mounted) setError("Failed to fetch balance");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchBalance();

    return () => {
      mounted = false;
    };
  }, [wallet, address]);

  // 5 Render
  if (!isConnected) return <div>Connect your wallet to see balance</div>;
  if (error) return <div>Error: {error}</div>;
  if (loading) return <div>Loading wallet & balance...</div>;

  return (
    <div className="p-4 bg-[#131315] text-white rounded-lg w-max">
      <p>
        <strong>Wallet:</strong> {address}
      </p>
      <p>
        <strong>Native SEI Balance:</strong> {balance}
      </p>
    </div>
  );
};

export default MyBalance;
