'use client';

import {useState} from 'react';
import {usePrivy, useWallets, useCreateWallet} from '@privy-io/react-auth';
import {formatEther} from 'viem';

export default function WalletsPage() {
  const {ready, authenticated} = usePrivy();
  const {wallets} = useWallets();
  const {createWallet} = useCreateWallet();
  const [balances, setBalances] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [createError, setCreateError] = useState('');

  if (!ready) {
    return <p className="text-gray-400">Loading Privy...</p>;
  }

  if (!authenticated) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-2">Embedded Wallets</h1>
        <p className="text-gray-400">Please log in first on the Auth page.</p>
      </div>
    );
  }

  async function handleCreateWallet(createAdditional: boolean) {
    setCreateError('');
    try {
      await createWallet({createAdditional});
    } catch (err: unknown) {
      setCreateError(err instanceof Error ? err.message : 'Failed to create wallet');
    }
  }

  async function fetchBalance(address: string) {
    const wallet = wallets.find((w) => w.address === address);
    if (!wallet) return;
    setLoading((prev) => ({...prev, [address]: true}));
    try {
      const provider = await wallet.getEthereumProvider();
      const result = (await provider.request({
        method: 'eth_getBalance',
        params: [address, 'latest'],
      })) as string;
      setBalances((prev) => ({...prev, [address]: formatEther(BigInt(result))}));
    } catch {
      setBalances((prev) => ({...prev, [address]: 'Error fetching balance'}));
    } finally {
      setLoading((prev) => ({...prev, [address]: false}));
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">Embedded Wallets</h1>
        <p className="text-gray-400 text-sm">Create wallets, list them, and check balances.</p>
      </div>

      {/* Create Wallet */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Create Wallet</h2>
        <div className="flex gap-2">
          <button
            onClick={() => handleCreateWallet(false)}
            className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500"
          >
            Create Wallet
          </button>
          <button
            onClick={() => handleCreateWallet(true)}
            className="rounded border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
          >
            Create Additional
          </button>
        </div>
        {createError && <p className="text-sm text-red-400">{createError}</p>}
      </section>

      {/* Wallet List */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Wallets ({wallets.length})</h2>
        {wallets.length === 0 ? (
          <p className="text-sm text-gray-400">No wallets found.</p>
        ) : (
          <div className="space-y-3">
            {wallets.map((wallet) => (
              <div
                key={wallet.address}
                className="rounded border border-white/10 bg-white/5 p-4 text-sm space-y-2"
              >
                <div className="flex items-center justify-between">
                  <code className="text-xs">{wallet.address}</code>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-xs text-gray-300">
                    {wallet.walletClientType}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>Chain: {wallet.chainId}</span>
                  <span>Type: {wallet.connectorType}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => fetchBalance(wallet.address)}
                    disabled={loading[wallet.address]}
                    className="rounded bg-white/10 px-3 py-1 text-xs hover:bg-white/20 disabled:opacity-40"
                  >
                    {loading[wallet.address] ? 'Fetching...' : 'Get Balance'}
                  </button>
                  {balances[wallet.address] !== undefined && (
                    <span className="text-xs text-gray-300">
                      {balances[wallet.address]} ETH
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
