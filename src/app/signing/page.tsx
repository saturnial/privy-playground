'use client';

import {useState} from 'react';
import {
  usePrivy,
  useSignMessage,
  useSignTypedData,
  useSendTransaction,
} from '@privy-io/react-auth';
import {parseEther} from 'viem';

const EXAMPLE_TYPED_DATA = {
  domain: {
    name: 'Privy Playground',
    version: '1',
    chainId: 11155111,
    verifyingContract: '0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC' as const,
  },
  types: {
    Person: [
      {name: 'name', type: 'string'},
      {name: 'wallet', type: 'address'},
    ],
    Mail: [
      {name: 'from', type: 'Person'},
      {name: 'to', type: 'Person'},
      {name: 'contents', type: 'string'},
    ],
  },
  primaryType: 'Mail' as const,
  message: {
    from: {name: 'Alice', wallet: '0xCD2a3d9F938E13CD947Ec05AbC7FE734Df8DD826'},
    to: {name: 'Bob', wallet: '0xbBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB'},
    contents: 'Hello from Privy Playground!',
  },
};

export default function SigningPage() {
  const {ready, authenticated} = usePrivy();
  const {signMessage} = useSignMessage();
  const {signTypedData} = useSignTypedData();
  const {sendTransaction} = useSendTransaction();

  const [message, setMessage] = useState('Hello from Privy Playground!');
  const [signature, setSignature] = useState('');
  const [typedSig, setTypedSig] = useState('');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('0.001');
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');

  if (!ready) {
    return <p className="text-gray-400">Loading Privy...</p>;
  }

  if (!authenticated) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-2">Signing & Transactions</h1>
        <p className="text-gray-400">Please log in first on the Auth page.</p>
      </div>
    );
  }

  async function handleSignMessage() {
    setError('');
    setSignature('');
    try {
      const sig = await signMessage({message});
      setSignature(sig.signature);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to sign message');
    }
  }

  async function handleSignTypedData() {
    setError('');
    setTypedSig('');
    try {
      const sig = await signTypedData(EXAMPLE_TYPED_DATA);
      setTypedSig(sig.signature);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to sign typed data');
    }
  }

  async function handleSendTransaction() {
    setError('');
    setTxHash('');
    if (!recipient) {
      setError('Please enter a recipient address');
      return;
    }
    try {
      const result = await sendTransaction({
        to: recipient as `0x${string}`,
        value: parseEther(amount),
      });
      setTxHash(result.hash);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to send transaction');
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">Signing & Transactions</h1>
        <p className="text-gray-400 text-sm">
          Sign messages, typed data (EIP-712), and send transactions on Sepolia.
        </p>
      </div>

      {error && (
        <div className="rounded border border-red-500/30 bg-red-500/5 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Sign Message */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Sign Message</h2>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="w-full rounded border border-white/10 bg-white/5 px-3 py-2 text-sm"
        />
        <button
          onClick={handleSignMessage}
          className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500"
        >
          Sign Message
        </button>
        {signature && (
          <div className="rounded border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-gray-400 mb-1">Signature:</p>
            <code className="text-xs break-all">{signature}</code>
          </div>
        )}
      </section>

      {/* Sign Typed Data */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Sign Typed Data (EIP-712)</h2>
        <pre className="rounded border border-white/10 bg-white/5 p-3 text-xs overflow-auto max-h-48">
          {JSON.stringify(EXAMPLE_TYPED_DATA, null, 2)}
        </pre>
        <button
          onClick={handleSignTypedData}
          className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500"
        >
          Sign Typed Data
        </button>
        {typedSig && (
          <div className="rounded border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-gray-400 mb-1">Signature:</p>
            <code className="text-xs break-all">{typedSig}</code>
          </div>
        )}
      </section>

      {/* Send Transaction */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Send Transaction (Sepolia)</h2>
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Recipient address (0x...)"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full rounded border border-white/10 bg-white/5 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Amount in ETH"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded border border-white/10 bg-white/5 px-3 py-2 text-sm"
          />
        </div>
        <button
          onClick={handleSendTransaction}
          className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500"
        >
          Send Transaction
        </button>
        {txHash && (
          <div className="rounded border border-green-500/30 bg-green-500/5 p-3 text-sm">
            <p className="text-green-400 mb-1">Transaction sent!</p>
            <a
              href={`https://sepolia.etherscan.io/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-indigo-400 underline break-all"
            >
              View on Sepolia Etherscan
            </a>
          </div>
        )}
      </section>

      <div className="rounded border border-yellow-500/30 bg-yellow-500/5 p-3 text-xs text-yellow-200">
        Transactions require Sepolia ETH. Get some from a faucet before sending.
      </div>
    </div>
  );
}
