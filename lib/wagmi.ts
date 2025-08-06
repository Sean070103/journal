import { http, createConfig } from 'wagmi'
import { base, baseSepolia, mainnet, sepolia } from 'wagmi/chains'
import { injected, walletConnect, coinbaseWallet, safe } from 'wagmi/connectors'

// Base Mainnet
export const baseConfig = createConfig({
  chains: [base, baseSepolia, mainnet, sepolia],
  connectors: [
    injected({
      target: 'metaMask',
    }),
    injected({
      target: 'phantom',
    }),
    injected({
      target: 'braveWallet',
    }),
    injected({
      target: 'tokenPocket',
    }),
    injected({
      target: 'coinbaseWallet',
    }),
    injected({
      target: 'rainbow',
    }),
    injected({
      target: 'trust',
    }),
    injected({
      target: 'imToken',
    }),
    walletConnect({ 
      projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'your-project-id',
      showQrModal: true,
    }),
    coinbaseWallet({ 
      appName: 'Journal Token',
      appLogoUrl: 'https://your-app-logo.png',
    }),
    safe(),
  ],
  transports: {
    [base.id]: http(),
    [baseSepolia.id]: http(),
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
})

// Base Sepolia for testing
export const baseSepoliaConfig = createConfig({
  chains: [baseSepolia, base, mainnet, sepolia],
  connectors: [
    injected({
      target: 'metaMask',
    }),
    injected({
      target: 'phantom',
    }),
    injected({
      target: 'braveWallet',
    }),
    injected({
      target: 'tokenPocket',
    }),
    injected({
      target: 'coinbaseWallet',
    }),
    injected({
      target: 'rainbow',
    }),
    injected({
      target: 'trust',
    }),
    injected({
      target: 'imToken',
    }),
    walletConnect({ 
      projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'your-project-id',
      showQrModal: true,
    }),
    coinbaseWallet({ 
      appName: 'Journal Token',
      appLogoUrl: 'https://your-app-logo.png',
    }),
    safe(),
  ],
  transports: {
    [baseSepolia.id]: http(),
    [base.id]: http(),
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
})

// Default config (uses Base Sepolia for development)
export const config = baseSepoliaConfig 