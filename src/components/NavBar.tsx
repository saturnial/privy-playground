'use client';

import Link from 'next/link';
import {usePrivy} from '@privy-io/react-auth';

const links = [
  {href: '/', label: 'Home'},
  {href: '/auth', label: 'Auth'},
  {href: '/wallets', label: 'Wallets'},
  {href: '/signing', label: 'Signing'},
  {href: '/funding', label: 'Funding'},
];

export default function NavBar() {
  const {authenticated, user} = usePrivy();

  return (
    <nav className="flex items-center justify-between border-b border-white/10 px-6 py-3">
      <div className="flex items-center gap-6">
        <span className="text-lg font-bold text-indigo-400">Privy Playground</span>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-2 text-sm">
        <span
          className={`h-2 w-2 rounded-full ${authenticated ? 'bg-green-400' : 'bg-red-400'}`}
        />
        <span className="text-gray-400">
          {authenticated
            ? user?.email?.address || user?.wallet?.address?.slice(0, 6) + '...' || 'Connected'
            : 'Not connected'}
        </span>
      </div>
    </nav>
  );
}
