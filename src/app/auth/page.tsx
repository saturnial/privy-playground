'use client';

import {useState} from 'react';
import {usePrivy, useLoginWithEmail, useLoginWithOAuth, useLogout} from '@privy-io/react-auth';

export default function AuthPage() {
  const {login, authenticated, user, ready} = usePrivy();
  const {logout} = useLogout();
  const {sendCode, loginWithCode, state: emailState} = useLoginWithEmail();
  const {initOAuth} = useLoginWithOAuth();

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  if (!ready) {
    return <p className="text-gray-400">Loading Privy...</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">Authentication</h1>
        <p className="text-gray-400 text-sm">Test Privy login methods and view user info.</p>
      </div>

      {/* Privy Modal Login */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Privy Modal Login</h2>
        <button
          onClick={login}
          disabled={authenticated}
          className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500 disabled:opacity-40"
        >
          {authenticated ? 'Already logged in' : 'Open Login Modal'}
        </button>
      </section>

      {/* Email OTP */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Email OTP</h2>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm flex-1"
          />
          <button
            onClick={() => sendCode({email})}
            disabled={!email || emailState.status === 'sending-code'}
            className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500 disabled:opacity-40"
          >
            Send Code
          </button>
        </div>
        {emailState.status === 'awaiting-code-input' && (
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter OTP code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm flex-1"
            />
            <button
              onClick={() => loginWithCode({code: otp})}
              disabled={!otp}
              className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500 disabled:opacity-40"
            >
              Verify
            </button>
          </div>
        )}
        {emailState.status === 'submitting-code' && (
          <p className="text-sm text-gray-400">Verifying code...</p>
        )}
      </section>

      {/* Social OAuth */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Social OAuth</h2>
        <div className="flex gap-2">
          {(['google', 'twitter', 'discord'] as const).map((provider) => (
            <button
              key={provider}
              onClick={() => initOAuth({provider})}
              disabled={authenticated}
              className="rounded border border-white/10 bg-white/5 px-4 py-2 text-sm capitalize hover:bg-white/10 disabled:opacity-40"
            >
              {provider}
            </button>
          ))}
        </div>
      </section>

      {/* User Info */}
      {authenticated && user && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">User Info</h2>
          <div className="rounded border border-white/10 bg-white/5 p-4 text-sm space-y-2">
            <p>
              <span className="text-gray-400">User ID:</span> {user.id}
            </p>
            {user.email && (
              <p>
                <span className="text-gray-400">Email:</span> {user.email.address}
              </p>
            )}
            {user.wallet && (
              <p>
                <span className="text-gray-400">Wallet:</span>{' '}
                <code className="text-xs">{user.wallet.address}</code>
              </p>
            )}
            <div>
              <span className="text-gray-400">Linked Accounts:</span>
              <ul className="mt-1 ml-4 list-disc text-xs text-gray-300">
                {user.linkedAccounts.map((account, i) => (
                  <li key={i}>
                    {account.type}
                    {'address' in account ? `: ${account.address}` : ''}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Logout */}
      {authenticated && (
        <section>
          <button
            onClick={logout}
            className="rounded border border-red-500/50 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
          >
            Logout
          </button>
        </section>
      )}
    </div>
  );
}
