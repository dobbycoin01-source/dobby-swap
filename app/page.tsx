"use client";

import { useState } from "react";

export default function Home() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  const connectWallet = async () => {
    try {
      const { solana } = window as any;

      if (solana && solana.isPhantom) {
        const response = await solana.connect();
        setWalletAddress(response.publicKey.toString());
      } else {
        alert("Phantom wallet not found. Please install it.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <h1 className="text-4xl font-bold mb-6">🐶 Dobby Swap</h1>

      {!walletAddress ? (
        <button
          onClick={connectWallet}
          className="bg-green-500 px-6 py-3 rounded text-black font-bold"
        >
          Connect Phantom Wallet
        </button>
      ) : (
        <div className="text-center">
          <p className="mb-4">Connected Wallet:</p>
          <p className="text-green-400 break-all">{walletAddress}</p>
        </div>
      )}
    </main>
  );
}