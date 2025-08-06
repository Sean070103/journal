'use client';

import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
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
  ChevronUp
} from 'lucide-react';
import { useJournalToken } from '@/hooks/useJournalToken';

interface BaseWalletProps {
  contractAddress: string;
}

export function BaseWallet({ contractAddress }: BaseWalletProps) {
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [userAddress, setUserAddress] = useState<string>('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [journalContent, setJournalContent] = useState('');
  const [burnAmount, setBurnAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const {
    contractInfo,
    userBalance,
    userStats,
    isLoading: contractLoading,
    isSubmitting,
    isBurning,
    submitJournalEntry,
    burnTokens,
    error,
    clearError
  } = useJournalToken({ contractAddress, signer });

  // Check wallet connection on mount
  useEffect(() => {
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          setSigner(signer);
          setUserAddress(address);
          setIsConnected(true);
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const connectWallet = async () => {
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        setIsLoading(true);
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setSigner(signer);
        setUserAddress(address);
        setIsConnected(true);
      } catch (error) {
        console.error('Error connecting wallet:', error);
      } finally {
        setIsLoading(false);
      }
    } else {
      alert('Please install MetaMask or another wallet extension');
    }
  };

  const disconnectWallet = () => {
    setSigner(null);
    setUserAddress('');
    setIsConnected(false);
    setIsDropdownOpen(false);
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(userAddress);
  };

  const handleSubmitJournal = async () => {
    if (!journalContent.trim()) return;
    
    await submitJournalEntry(journalContent);
    setJournalContent('');
  };

  const handleBurnTokens = async () => {
    if (!burnAmount || parseFloat(burnAmount) <= 0) return;
    
    await burnTokens(burnAmount);
    setBurnAmount('');
  };

  const getConsecutiveProgress = () => {
    if (!userStats) return 0;
    const progress = (userStats.consecutiveDays / 7) * 100;
    return Math.min(progress, 100);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="space-y-6">
      {/* Wallet Connection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Base Wallet
          </CardTitle>
          <CardDescription>
            Connect your wallet to interact with the Journal Token
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isConnected ? (
            <Button 
              onClick={connectWallet} 
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wallet className="mr-2 h-4 w-4" />
                  Connect Wallet
                </>
              )}
            </Button>
          ) : (
            <div className="space-y-4">
              {/* Wallet Info */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-green-600" />
                  <span className="font-medium">Connected</span>
                  <Badge variant="secondary">{formatAddress(userAddress)}</Badge>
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
                      <span className="text-sm font-mono">{userAddress}</span>
                      <Button variant="ghost" size="sm" onClick={copyAddress}>
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  {/* Token Holdings */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">JRNL Balance:</span>
                    <span className="text-sm font-medium">{userBalance} JRNL</span>
                  </div>

                  {/* Wallet Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Send className="mr-1 h-3 w-3" />
                      Send
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <ExternalLink className="mr-1 h-3 w-3" />
                      View on Explorer
                    </Button>
                    <Button variant="destructive" size="sm" onClick={disconnectWallet}>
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
              <Button 
                onClick={handleSubmitJournal}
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
      {isConnected && parseFloat(userBalance) > 0 && (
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
              Available: {userBalance} {contractInfo?.symbol}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>
            {error}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearError}
              className="ml-2"
            >
              Dismiss
            </Button>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
} 