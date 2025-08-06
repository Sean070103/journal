import { WagmiWallet } from '@/components/WagmiWallet';
import { WagmiProviderWrapper } from '@/components/WagmiProvider';

export default function WalletPage() {
  // This would be your deployed contract address on Base
  const contractAddress = process.env.NEXT_PUBLIC_JOURNAL_TOKEN_ADDRESS || '0x0000000000000000000000000000000000000000';

  return (
    <WagmiProviderWrapper>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Base Wallet Demo</h1>
            <p className="text-muted-foreground">
              A comprehensive wallet integration for the Journal Token smart contract on Base
            </p>
          </div>

          <WagmiWallet contractAddress={contractAddress} />

          <div className="mt-8 p-6 bg-blue-50 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Features</h2>
            <ul className="space-y-2 text-sm">
              <li>• Wallet connection with MetaMask, WalletConnect, and Coinbase Wallet</li>
              <li>• Real-time token balance and user statistics</li>
              <li>• Journal entry submission with token rewards</li>
              <li>• Consecutive day tracking and bonus rewards</li>
              <li>• Token burning functionality</li>
              <li>• Base network integration (Sepolia testnet)</li>
              <li>• Optimized for Base L2 with lower gas fees</li>
            </ul>
          </div>

          <div className="mt-6 p-6 bg-green-50 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Base Network Benefits</h2>
            <ul className="space-y-2 text-sm">
              <li>• Lower gas fees compared to Ethereum mainnet</li>
              <li>• Faster transaction confirmations</li>
              <li>• Full EVM compatibility</li>
              <li>• Built on Ethereum's security</li>
              <li>• Optimized for DeFi and social applications</li>
            </ul>
          </div>
        </div>
      </div>
    </WagmiProviderWrapper>
  );
} 