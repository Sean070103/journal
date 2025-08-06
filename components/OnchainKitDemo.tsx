'use client';

import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletAdvancedAddressDetails,
  WalletAdvancedTokenHoldings,
  WalletAdvancedTransactionActions,
  WalletAdvancedWalletActions,
} from '@coinbase/onchainkit/wallet';
import { Buy } from "@coinbase/onchainkit/buy";
import { FundCard } from "@coinbase/onchainkit/fund";
import { Earn } from '@coinbase/onchainkit/earn';
import { Transaction } from "@coinbase/onchainkit/transaction";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Wallet as WalletIcon,
  ShoppingCart,
  TrendingUp,
  PiggyBank,
  Send
} from 'lucide-react';

export function OnchainKitDemo() {
  // USDC token for Base network
  const usdcToken = {
    name: 'USDC',
    address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as `0x${string}`,
    symbol: 'USDC',
    decimals: 6,
    chainId: 8453,
    image: '/usdc-icon.png',
  };

  // Example transaction calls
  const exampleCalls = [
    {
      address: '0x1234567890123456789012345678901234567890' as `0x${string}`,
      abi: [
        {
          name: 'transfer',
          type: 'function',
          inputs: [
            { name: 'to', type: 'address' },
            { name: 'amount', type: 'uint256' }
          ],
          outputs: [{ name: '', type: 'bool' }],
          stateMutability: 'nonpayable',
        },
      ],
      functionName: 'transfer',
      args: ['0x0987654321098765432109876543210987654321', '1000000000000000000'],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Wallet Advanced Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <WalletIcon className="h-5 w-5" />
            Wallet Advanced Demo
          </CardTitle>
          <CardDescription>
            Complete wallet integration with advanced features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Wallet>
            <ConnectWallet />
            <WalletDropdown>
              <WalletAdvancedWalletActions />
              <WalletAdvancedAddressDetails />
              <WalletAdvancedTransactionActions />
              <WalletAdvancedTokenHoldings />
            </WalletDropdown>
          </Wallet>
        </CardContent>
      </Card>

      {/* Buy Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Buy USDC Demo
          </CardTitle>
          <CardDescription>
            Purchase USDC tokens directly through Coinbase
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Buy toToken={usdcToken} />
        </CardContent>
      </Card>

      {/* Fund Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PiggyBank className="h-5 w-5" />
            Fund Wallet Demo
          </CardTitle>
          <CardDescription>
            Add funds to your wallet using various payment methods
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FundCard
            assetSymbol="ETH"
            country="US"
            currency="USD"
            presetAmountInputs={['10', '20', '100']}
          />
        </CardContent>
      </Card>

      {/* Earn Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Earn Demo
          </CardTitle>
          <CardDescription>
            Earn yield on your assets through DeFi vaults
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Earn vaultAddress="0x7BfA7C4f149E7415b73bdeDfe609237e29CBF34A" />
        </CardContent>
      </Card>

      {/* Transaction Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Transaction Demo
          </CardTitle>
          <CardDescription>
            Execute smart contract transactions with ease
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Transaction calls={exampleCalls}>
            <Button>
              Execute Transaction
            </Button>
          </Transaction>
        </CardContent>
      </Card>

      {/* Usage Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>How to Use</CardTitle>
          <CardDescription>
            Integration guide for OnchainKit components
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-semibold">1. Wallet Integration</h4>
            <p className="text-sm text-muted-foreground">
              The Wallet component provides a complete wallet experience with connection, 
              address details, transaction history, and token holdings.
            </p>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold">2. Buy Tokens</h4>
            <p className="text-sm text-muted-foreground">
              The Buy component allows users to purchase tokens directly through Coinbase 
              with fiat currency.
            </p>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold">3. Fund Wallet</h4>
            <p className="text-sm text-muted-foreground">
              The FundCard component provides multiple payment options to add funds 
              to the user's wallet.
            </p>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold">4. Earn Yield</h4>
            <p className="text-sm text-muted-foreground">
              The Earn component connects to DeFi vaults where users can deposit 
              assets to earn yield.
            </p>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold">5. Execute Transactions</h4>
            <p className="text-sm text-muted-foreground">
              The Transaction component handles smart contract interactions with 
              proper error handling and user confirmation.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 