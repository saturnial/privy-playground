'use client';

import {useEffect, useState} from 'react';
import {PrivyProvider} from '@privy-io/react-auth';
import {sepolia, baseSepolia} from 'viem/chains';

export default function Providers({children}: {children: React.ReactNode}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || ''}
      config={{
        appearance: {
          theme: 'dark',
          accentColor: '#6366f1',
        },
        defaultChain: sepolia,
        supportedChains: [sepolia, baseSepolia],
        embeddedWallets: {
          ethereum: {
            createOnLogin: 'users-without-wallets',
          },
        },
      }}
    >
      {children}
    </PrivyProvider>
  );
}
