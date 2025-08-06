'use client';

import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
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
import { useJournalToken } from '@/hooks/useJournalToken';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Trophy, 
  CheckCircle,
  Loader2,
  Coins,
  TrendingUp
} from 'lucide-react';

interface JournalTokenWalletProps {
  contractAddress: string;
}

export function JournalTokenWallet({ contractAddress }: JournalTokenWalletProps) {
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const {
    contractInfo,
    userBalance,
    userStats,
    userAddress,
    isLoading,
    isSubmitting,
    submitJournalEntry,
    error,
    clearError
  } = useJournalToken({ contractAddress, signer });

  const [journalContent, setJournalContent] = useState('');

  // Handle wallet connection
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await provider.listAccounts();
          if (accounts.length > 0) {
            const signer = await provider.getSigner();
            setSigner(signer);
            setIsConnected(true);
          }
        } catch (error) {
          console.error('Error checking wallet connection:', error);
        }
      }
    };

    checkConnection();
  }, []);

  const handleSubmitJournal = async () => {
    if (!journalContent.trim()) return;
    
    await submitJournalEntry(journalContent);
    setJournalContent('');
  };

  const getConsecutiveProgress = () => {
    if (!userStats) return 0;
    const progress = (userStats.consecutiveDays / 7) * 100;
    return Math.min(progress, 100);
  };

  // Define transaction calls for OnchainKit
  const createJournalEntryCalls = (content: string) => {
    if (!contractAddress) return [];
    
    const entryHash = ethers.keccak256(ethers.toUtf8Bytes(content));
    
    return [
      {
        address: contractAddress as `0x${string}`,
        abi: [
          {
            name: 'submitJournalEntry',
            type: 'function',
            inputs: [{ name: 'entryHash', type: 'bytes32' }],
            outputs: [],
            stateMutability: 'nonpayable',
          },
        ],
        functionName: 'submitJournalEntry',
        args: [entryHash],
      },
    ];
  };

  // USDC token for Base network
  const usdcToken = {
    name: 'USDC',
    address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as `0x${string}`,
    symbol: 'USDC',
    decimals: 6,
    chainId: 8453,
    image: '/usdc-icon.png', // You'll need to add this image
  };

  return (
    <div className="space-y-6">
      {/* Wallet Connection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5" />
            Wallet & Journal Token
          </CardTitle>
          <CardDescription>
            Connect your wallet to start earning JRNL tokens for journal entries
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

      {/* Contract Information */}
      {contractInfo && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {contractInfo.name} ({contractInfo.symbol})
            </CardTitle>
            <CardDescription>
              Total Supply: {parseFloat(contractInfo.totalSupply).toLocaleString()} {contractInfo.symbol}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Total Entries:</span>
                <span className="ml-2">{contractInfo.totalEntries.toLocaleString()}</span>
              </div>
              <div>
                <span className="font-medium">Status:</span>
                <Badge variant={contractInfo.paused ? "destructive" : "default"} className="ml-2">
                  {contractInfo.paused ? "Paused" : "Active"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* User Statistics */}
      {userAddress && userStats && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Your Journal Stats
            </CardTitle>
            <CardDescription>
              Address: {userAddress.slice(0, 6)}...{userAddress.slice(-4)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{userStats.entryCount}</div>
                <div className="text-sm text-muted-foreground">Entries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{userStats.consecutiveDays}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{userBalance}</div>
                <div className="text-sm text-muted-foreground">{contractInfo?.symbol}</div>
              </div>
            </div>

            {/* Consecutive Days Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Consecutive Days Progress</span>
                <span>{userStats.consecutiveDays}/7</span>
              </div>
              <Progress value={getConsecutiveProgress()} className="h-2" />
              {userStats.consecutiveDays >= 7 && (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Bonus unlocked!</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Journal Entry Submission */}
      {isConnected && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Submit Journal Entry
            </CardTitle>
            <CardDescription>
              Write your journal entry and earn {contractInfo?.symbol} tokens
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Write your journal entry here..."
              value={journalContent}
              onChange={(e) => setJournalContent(e.target.value)}
              rows={4}
              disabled={isSubmitting}
            />
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Reward: 10 {contractInfo?.symbol} tokens
                {userStats && userStats.consecutiveDays >= 7 && (
                  <span className="ml-2 text-green-600">
                    + 50 bonus tokens
                  </span>
                )}
              </div>
              <Transaction 
                calls={createJournalEntryCalls(journalContent)}
                onSuccess={() => {
                  setJournalContent('');
                  // Refresh data after successful transaction
                }}
              >
                <Button 
                  disabled={isSubmitting || !journalContent.trim()}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <BookOpen className="mr-2 h-4 w-4" />
                      Submit Entry
                    </>
                  )}
                </Button>
              </Transaction>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Buy USDC */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Buy USDC
          </CardTitle>
          <CardDescription>
            Purchase USDC to use in DeFi applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Buy toToken={usdcToken} />
        </CardContent>
      </Card>

      {/* Fund Card */}
      <Card>
        <CardHeader>
          <CardTitle>Fund Your Wallet</CardTitle>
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

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-red-600">
              <span className="text-sm font-medium">Error:</span>
              <span className="text-sm">{error}</span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={clearError}
                className="ml-auto"
              >
                Dismiss
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 