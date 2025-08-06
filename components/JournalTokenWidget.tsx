'use client';

import { useState } from 'react';
import { ethers } from 'ethers';
import { useJournalToken } from '@/hooks/useJournalToken';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Flame, 
  Trophy, 
  Coins, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';

interface JournalTokenWidgetProps {
  contractAddress: string;
  signer?: ethers.Signer;
}

export function JournalTokenWidget({ contractAddress, signer }: JournalTokenWidgetProps) {
  const [journalContent, setJournalContent] = useState('');
  const [burnAmount, setBurnAmount] = useState('');
  
  const {
    contractInfo,
    userBalance,
    userStats,
    userAddress,
    isLoading,
    isSubmitting,
    isBurning,
    submitJournalEntry,
    burnTokens,
    refreshData,
    error,
    clearError
  } = useJournalToken({ contractAddress, signer });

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading contract data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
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

      {/* Contract Info */}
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

      {/* User Stats */}
      {userAddress && userStats && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Your Stats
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

      {/* Submit Journal Entry */}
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
            disabled={isSubmitting || !userAddress}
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
              disabled={isSubmitting || !journalContent.trim() || !userAddress}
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

      {/* Burn Tokens */}
      {userAddress && parseFloat(userBalance) > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-5 w-5" />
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
                    <Flame className="mr-2 h-4 w-4" />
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

      {/* Connect Wallet Prompt */}
      {!userAddress && (
        <Card>
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Connect Your Wallet</h3>
            <p className="text-muted-foreground mb-4">
              Connect your wallet to start earning {contractInfo?.symbol} tokens for your journal entries.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Refresh Button */}
      <div className="flex justify-center">
        <Button 
          variant="outline" 
          onClick={refreshData}
          disabled={isLoading}
        >
          <Loader2 className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Data
        </Button>
      </div>
    </div>
  );
} 