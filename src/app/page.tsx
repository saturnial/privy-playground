import Link from 'next/link';

const features = [
  {
    href: '/auth',
    title: 'Authentication',
    description: 'Modal login, email OTP, social OAuth, user info, and logout.',
  },
  {
    href: '/wallets',
    title: 'Embedded Wallets',
    description: 'Create embedded wallets, list wallets, and fetch balances.',
  },
  {
    href: '/signing',
    title: 'Signing & Transactions',
    description: 'Sign messages, sign typed data (EIP-712), and send transactions on Sepolia.',
  },
  {
    href: '/funding',
    title: 'Funding',
    description: 'Fund wallets via Privy modal with configurable options.',
  },
];

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Privy SDK Playground</h1>
      <p className="text-gray-400 mb-8">
        A Next.js app for testing all major Privy SDK features. Select a feature below to get
        started.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="block rounded-lg border border-white/10 p-5 hover:border-indigo-500/50 hover:bg-white/5 transition-all"
          >
            <h2 className="text-lg font-semibold mb-1">{feature.title}</h2>
            <p className="text-sm text-gray-400">{feature.description}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-4 text-sm text-yellow-200">
        <strong>Setup:</strong> Replace <code>YOUR_PRIVY_APP_ID_HERE</code> in{' '}
        <code>.env.local</code> with your App ID from{' '}
        <span className="underline">dashboard.privy.io</span>, then restart the dev server.
      </div>
    </div>
  );
}
