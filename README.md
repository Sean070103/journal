# Journal Token Smart Contract - Base Network Integration

A Solidity smart contract that rewards users with tokens for maintaining a journal and writing consistently, deployed on Base (Ethereum L2).

## Features

- **Token Rewards**: Users earn 10 JRNL tokens for each journal entry
- **Consecutive Day Bonus**: 50 bonus tokens for maintaining a 7-day streak
- **User Statistics**: Track entry count, consecutive days, and last entry date
- **Token Burning**: Users can burn their own tokens (deflationary mechanism)
- **Pausable**: Emergency pause functionality for the contract owner
- **ERC20 Compliant**: Standard ERC20 token with full compatibility
- **Base Network**: Optimized for Base L2 with lower gas fees
- **Wagmi Integration**: Modern wallet integration with multiple providers

## Smart Contract Details

### Token Information
- **Name**: Journal Token
- **Symbol**: JRNL
- **Decimals**: 18
- **Initial Supply**: 1,000,000 tokens
- **Reward per Entry**: 10 tokens
- **Consecutive Bonus**: 50 tokens (after 7 consecutive days)
- **Network**: Base (Ethereum L2)

### Key Functions

#### `submitJournalEntry(bytes32 entryHash)`
- Submit a journal entry and receive tokens
- Tracks consecutive days for bonus rewards
- Emits `JournalEntrySubmitted` event

#### `getUserStats(address user)`
- Returns user statistics:
  - Entry count
  - Consecutive days streak
  - Last entry date

#### `burn(uint256 amount)`
- Burn your own tokens
- Emits `TokensBurned` event

#### `pause()` / `unpause()`
- Emergency pause functionality (owner only)

## Base Network Benefits

- **Lower Gas Fees**: Significantly cheaper than Ethereum mainnet
- **Faster Transactions**: Quick confirmations on L2
- **EVM Compatible**: Full Ethereum compatibility
- **Security**: Built on Ethereum's security model
- **Social Focus**: Optimized for social and DeFi applications

## Development Setup

### Prerequisites
- Node.js (v16 or higher)
- pnpm (recommended) or npm
- MetaMask or other wallet extension

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Create a `.env` file in the root directory:
```env
# Base Network Configuration
PRIVATE_KEY=your_private_key_here
BASE_URL=https://mainnet.base.org
BASE_SEPOLIA_URL=https://sepolia.base.org
BASESCAN_API_KEY=your_basescan_api_key

# Contract addresses (after deployment)
NEXT_PUBLIC_JOURNAL_TOKEN_ADDRESS=your_deployed_contract_address
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
```

### Compilation

Compile the smart contract:
```bash
pnpm compile
```

### Testing

Run the test suite:
```bash
pnpm test
```

### Local Development

1. Start a local Hardhat node:
```bash
pnpm node
```

2. Deploy to local network:
```bash
pnpm deploy
```

### Deployment

#### Base Sepolia Testnet
```bash
pnpm deploy:base-sepolia
```

#### Base Mainnet
```bash
pnpm deploy:base
```

#### Local Network
```bash
pnpm deploy
```

### Contract Verification

After deployment, verify the contract on BaseScan:
```bash
pnpm verify --network base-sepolia CONTRACT_ADDRESS
```

## Frontend Integration

### Wagmi Wallet Component

The project includes a comprehensive wagmi-based wallet component that provides:

- **Multi-Wallet Support**: MetaMask, WalletConnect, Coinbase Wallet
- **Real-time Data**: Token balances, user statistics, contract info
- **Transaction Handling**: Journal submissions, token burning
- **Base Integration**: Optimized for Base network
- **Error Handling**: Comprehensive error management

### Usage

```tsx
import { WagmiWallet } from '@/components/WagmiWallet';
import { WagmiProviderWrapper } from '@/components/WagmiProvider';

function App() {
  return (
    <WagmiProviderWrapper>
      <WagmiWallet contractAddress="YOUR_CONTRACT_ADDRESS" />
    </WagmiProviderWrapper>
  );
}
```

### Demo Page

Visit `/wallet` to see the complete wallet integration in action.

## Wallet Features

- **Connect/Disconnect**: Seamless wallet connection
- **Address Display**: Shows formatted address with copy functionality
- **Balance Tracking**: Real-time JRNL token balance
- **Journal Submission**: Submit entries and earn tokens
- **Progress Tracking**: Visual progress for consecutive days
- **Token Burning**: Burn tokens for deflationary mechanism
- **Network Info**: Base network information and contract details

## Security Features

- **Ownable**: Only the contract owner can pause/unpause
- **Pausable**: Emergency stop functionality
- **Input Validation**: Rejects empty entry hashes
- **Safe Math**: Uses OpenZeppelin's safe math operations
- **Access Control**: Proper access control for administrative functions

## Gas Optimization

- Uses Solidity optimizer with 200 runs
- Efficient storage patterns
- Minimal external calls
- Optimized for Base L2 operations

## Events

The contract emits the following events:

- `JournalEntrySubmitted(address user, uint256 entryId, uint256 reward)`
- `ConsecutiveBonusAwarded(address user, uint256 bonusAmount)`
- `TokensBurned(address user, uint256 amount)`

## Base Network Configuration

### RPC Endpoints
- **Base Mainnet**: `https://mainnet.base.org`
- **Base Sepolia**: `https://sepolia.base.org`

### Chain IDs
- **Base Mainnet**: 8453
- **Base Sepolia**: 84532

### Block Explorer
- **BaseScan**: `https://basescan.org`
- **Base Sepolia**: `https://sepolia.basescan.org`

## License

MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## Support

For questions or support, please open an issue on GitHub. 