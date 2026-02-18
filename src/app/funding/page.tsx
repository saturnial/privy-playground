'use client';

import {useState} from 'react';
import {usePrivy, useWallets, useFundWallet} from '@privy-io/react-auth';
import {sepolia, baseSepolia} from 'viem/chains';

const CHAINS = [
  {label: 'Sepolia', chain: sepolia},
  {label: 'Base Sepolia', chain: baseSepolia},
];

export default function FundingPage() {
  const {ready, authenticated} = usePrivy();
  const {wallets} = useWallets();
  const {fundWallet} = useFundWallet();

  const [selectedChainIndex, setSelectedChainIndex] = useState(0);
  const [amount, setAmount] = useState('0.01');
  const [asset, setAsset] = useState<'native-currency' | 'USDC'>('native-currency');
  const [result, setResult] = useState<string>('');

  if (!ready) {
    return <p className="text-gray-400">Loading Privy...</p>;
  }

  if (!authenticated) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-2">Funding</h1>
        <p className="text-gray-400">Please log in first on the Auth page.</p>
      </div>
    );
  }

  const embeddedWallet = wallets.find((w) => w.connectorType === 'embedded');
  const walletAddress = embeddedWallet?.address || wallets[0]?.address;

  async function handleFundDefault() {
    if (!walletAddress) return;
    setResult('');
    try {
      await fundWallet({
        address: walletAddress,
        options: {chain: sepolia},
      });
      setResult('Funding flow completed.');
    } catch (err: unknown) {
      setResult(err instanceof Error ? err.message : 'Funding failed');
    }
  }

  async function handleFundCustom() {
    if (!walletAddress) return;
    setResult('');
    try {
      await fundWallet({
        address: walletAddress,
        options: {
          chain: CHAINS[selectedChainIndex].chain,
          amount,
          asset,
        },
      });
      setResult('Funding flow completed.');
    } catch (err: unknown) {
      setResult(err instanceof Error ? err.message : 'Funding failed');
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">Funding</h1>
        <p className="text-gray-400 text-sm">
          Fund your wallet using the Privy on-ramp modal.
        </p>
      </div>

      {!walletAddress ? (
        <p className="text-sm text-gray-400">
          No wallet found. Create one on the Wallets page first.
        </p>
      ) : (
        <>
          <div className="text-sm text-gray-400">
            Funding wallet: <code className="text-xs">{walletAddress}</code>
          </div>

          {/* Default Funding */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold">Quick Fund (Sepolia)</h2>
            <button
              onClick={handleFundDefault}
              className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500"
            >
              Fund Wallet
            </button>
          </section>

          {/* Custom Funding */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold">Custom Funding</h2>
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Chain</label>
                <select
                  value={selectedChainIndex}
                  onChange={(e) => setSelectedChainIndex(Number(e.target.value))}
                  className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm w-full"
                >
                  {CHAINS.map((c, i) => (
                    <option key={c.label} value={i}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Amount</label>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm w-full"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Asset</label>
                <select
                  value={asset}
                  onChange={(e) => setAsset(e.target.value as 'native-currency' | 'USDC')}
                  className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm w-full"
                >
                  <option value="native-currency">Native Currency (ETH)</option>
                  <option value="USDC">USDC</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleFundCustom}
              className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500"
            >
              Fund with Options
            </button>
          </section>

          {/* Result */}
          {result && (
            <div className="rounded border border-white/10 bg-white/5 p-3 text-sm">
              <p className="text-xs text-gray-400 mb-1">Result:</p>
              <p>{result}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
