'use client';

import { useState } from 'react';
import { useAccount, useBalance, useConnect, useDisconnect, useWriteContract, useReadContract } from 'wagmi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { 
  Wallet, 
  BookOpen, 
  Trophy, 
  CheckCircle,
  Loader2,
  Coins,
  TrendingUp,
  Send,
  Copy,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  AlertCircle
} from 'lucide-react';

interface WagmiWalletProps {
  contractAddress: string;
}

// JournalToken ABI for wagmi
const journalTokenAbi = [
  {
    name: 'name',
    type: 'function',
    inputs: [],
    outputs: [{ name: '', type: 'string' }],
    stateMutability: 'view',
  },
  {
    name: 'symbol',
    type: 'function',
    inputs: [],
    outputs: [{ name: '', type: 'string' }],
    stateMutability: 'view',
  },
  {
    name: 'totalSupply',
    type: 'function',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    name: 'getTotalEntries',
    type: 'function',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    name: 'paused',
    type: 'function',
    inputs: [],
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    name: 'getUserStats',
    type: 'function',
    inputs: [{ name: 'user', type: 'address' }],
    outputs: [
      { name: 'entryCount', type: 'uint256' },
      { name: 'consecutiveDays', type: 'uint256' },
      { name: 'lastEntryDate', type: 'uint256' }
    ],
    stateMutability: 'view',
  },
  {
    name: 'submitJournalEntry',
    type: 'function',
    inputs: [{ name: 'entryHash', type: 'bytes32' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    name: 'burn',
    type: 'function',
    inputs: [{ name: 'amount', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
] as const;

export function WagmiWallet({ contractAddress }: WagmiWalletProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [journalContent, setJournalContent] = useState('');
  const [burnAmount, setBurnAmount] = useState('');

  // Wagmi hooks
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  // Contract reads
  const { data: tokenName } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: journalTokenAbi,
    functionName: 'name',
  });

  const { data: tokenSymbol } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: journalTokenAbi,
    functionName: 'symbol',
  });

  const { data: totalSupply } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: journalTokenAbi,
    functionName: 'totalSupply',
  });

  const { data: totalEntries } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: journalTokenAbi,
    functionName: 'getTotalEntries',
  });

  const { data: isPaused } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: journalTokenAbi,
    functionName: 'paused',
  });

  const { data: userStats } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: journalTokenAbi,
    functionName: 'getUserStats',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  // Token balance
  const { data: balance } = useBalance({
    address,
    token: contractAddress as `0x${string}`,
    query: {
      enabled: !!address && !!contractAddress,
    },
  });

  // Contract writes
  const { writeContract: submitEntry, isPending: isSubmitting } = useWriteContract();

  const { writeContract: burnTokens, isPending: isBurning } = useWriteContract();

  const handleSubmitJournal = async () => {
    if (!journalContent.trim() || !address) return;

    // Create hash of journal entry content
    const encoder = new TextEncoder();
    const data = encoder.encode(journalContent);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const entryHash = '0x' + hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    submitEntry({
      address: contractAddress as `0x${string}`,
      abi: journalTokenAbi,
      functionName: 'submitJournalEntry',
      args: [entryHash as `0x${string}`],
    });

    setJournalContent('');
  };

  const handleBurnTokens = () => {
    if (!burnAmount || parseFloat(burnAmount) <= 0 || !balance) return;

    const amountWei = BigInt(Math.floor(parseFloat(burnAmount) * Math.pow(10, 18)));

    burnTokens({
      address: contractAddress as `0x${string}`,
      abi: journalTokenAbi,
      functionName: 'burn',
      args: [amountWei],
    });

    setBurnAmount('');
  };

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
    }
  };

  const getConsecutiveProgress = () => {
    if (!userStats) return 0;
    const progress = (Number(userStats[1]) / 7) * 100; // consecutiveDays
    return Math.min(progress, 100);
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const formatBalance = (bal: bigint | undefined) => {
    if (!bal) return '0';
    return (Number(bal) / Math.pow(10, 18)).toFixed(2);
  };

  return (
    <div className="space-y-6">
      {/* Wallet Connection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Base Wallet (Wagmi)
          </CardTitle>
          <CardDescription>
            Connect your wallet to interact with the Journal Token on Base
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isConnected ? (
            <div className="space-y-3">
              {connectors.map((connector) => (
                <Button
                  key={connector.uid}
                  onClick={() => connect({ connector })}
                  disabled={isPending}
                  className="w-full"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Wallet className="mr-2 h-4 w-4" />
                      Connect {connector.name}
                    </>
                  )}
                </Button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Wallet Info */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-green-600" />
                  <span className="font-medium">Connected</span>
                  <Badge variant="secondary">{formatAddress(address!)}</Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  {isDropdownOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </Button>
              </div>

              {/* Wallet Dropdown */}
              {isDropdownOpen && (
                <div className="space-y-3 p-4 border rounded-lg">
                  {/* Address Details */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Address:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono">{address}</span>
                      <Button variant="ghost" size="sm" onClick={copyAddress}>
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  {/* Token Holdings */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">JRNL Balance:</span>
                    <span className="text-sm font-medium">{formatBalance(balance?.value)} {tokenSymbol}</span>
                  </div>

                  {/* Wallet Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Send className="mr-1 h-3 w-3" />
                      Send
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <ExternalLink className="mr-1 h-3 w-3" />
                      View on BaseScan
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => disconnect()}>
                      Disconnect
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Contract Information */}
      {tokenName && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {tokenName} ({tokenSymbol})
            </CardTitle>
            <CardDescription>
              Total Supply: {totalSupply ? formatBalance(totalSupply) : '0'} {tokenSymbol}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Total Entries:</span>
                <span className="ml-2">{totalEntries?.toString() || '0'}</span>
              </div>
              <div>
                <span className="font-medium">Status:</span>
                <Badge variant={isPaused ? "destructive" : "default"} className="ml-2">
                  {isPaused ? "Paused" : "Active"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* User Statistics */}
      {isConnected && userStats && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Your Journal Stats
            </CardTitle>
            <CardDescription>
              Track your writing progress and earn rewards
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{userStats[0].toString()}</div>
                <div className="text-sm text-muted-foreground">Entries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{userStats[1].toString()}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{formatBalance(balance?.value)}</div>
                <div className="text-sm text-muted-foreground">{tokenSymbol}</div>
              </div>
            </div>

            {/* Consecutive Days Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Consecutive Days Progress</span>
                <span>{userStats[1].toString()}/7</span>
              </div>
              <Progress value={getConsecutiveProgress()} className="h-2" />
              {Number(userStats[1]) >= 7 && (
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
              Write your journal entry and earn {tokenSymbol} tokens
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
                Reward: 10 {tokenSymbol} tokens
                {userStats && Number(userStats[1]) >= 7 && (
                  <span className="ml-2 text-green-600">
                    + 50 bonus tokens
                  </span>
                )}
              </div>
              <Button 
                onClick={() => handleSubmitJournal()}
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
            </div>
          </CardContent>
        </Card>
      )}

      {/* Burn Tokens */}
      {isConnected && balance && Number(formatBalance(balance.value)) > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Burn Tokens
            </CardTitle>
            <CardDescription>
              Burn your tokens to reduce total supply (deflationary mechanism)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Amount to burn"
                value={burnAmount}
                onChange={(e) => setBurnAmount(e.target.value)}
                disabled={isBurning}
                min="0"
                step="0.1"
              />
              <Button 
                onClick={handleBurnTokens}
                disabled={isBurning || !burnAmount || parseFloat(burnAmount) <= 0}
                variant="destructive"
              >
                {isBurning ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Burning...
                  </>
                ) : (
                  <>
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Burn
                  </>
                )}
              </Button>
            </div>
            <div className="text-sm text-muted-foreground">
              Available: {formatBalance(balance.value)} {tokenSymbol}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Network Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5" />
            Network Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span>Network:</span>
              <Badge variant="outline">Base Sepolia</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Chain ID:</span>
              <span>84532</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Contract:</span>
              <span className="font-mono text-xs">{contractAddress}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 