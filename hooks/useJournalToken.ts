import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { 
  JournalTokenService, 
  UserStats, 
  createJournalTokenContract 
} from '@/lib/contract';

interface UseJournalTokenProps {
  contractAddress: string;
  signer?: ethers.Signer;
}

interface UseJournalTokenReturn {
  // Contract state
  contractInfo: {
    name: string;
    symbol: string;
    decimals: number;
    totalSupply: string;
    totalEntries: number;
    paused: boolean;
    owner: string;
  } | null;
  
  // User state
  userBalance: string;
  userStats: UserStats | null;
  userAddress: string | null;
  
  // Loading states
  isLoading: boolean;
  isSubmitting: boolean;
  isBurning: boolean;
  
  // Actions
  submitJournalEntry: (content: string) => Promise<void>;
  burnTokens: (amount: string) => Promise<void>;
  refreshData: () => Promise<void>;
  
  // Error handling
  error: string | null;
  clearError: () => void;
}

export function useJournalToken({ 
  contractAddress, 
  signer 
}: UseJournalTokenProps): UseJournalTokenReturn {
  const [contractService, setContractService] = useState<JournalTokenService | null>(null);
  const [contractInfo, setContractInfo] = useState<UseJournalTokenReturn['contractInfo']>(null);
  const [userBalance, setUserBalance] = useState<string>('0');
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [userAddress, setUserAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isBurning, setIsBurning] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize contract service
  useEffect(() => {
    if (contractAddress && signer) {
      const service = createJournalTokenContract(contractAddress, signer);
      setContractService(service);
    }
  }, [contractAddress, signer]);

  // Get user address
  useEffect(() => {
    const getUserAddress = async () => {
      if (signer) {
        try {
          const address = await signer.getAddress();
          setUserAddress(address);
        } catch (err) {
          console.error('Error getting user address:', err);
        }
      }
    };

    getUserAddress();
  }, [signer]);

  // Load contract data
  const loadContractData = useCallback(async () => {
    if (!contractService) return;

    try {
      setIsLoading(true);
      setError(null);

      const [info, balance, stats] = await Promise.all([
        contractService.getContractInfo(),
        userAddress ? contractService.getBalance(userAddress) : Promise.resolve('0'),
        userAddress ? contractService.getUserStats(userAddress) : Promise.resolve(null)
      ]);

      setContractInfo(info);
      setUserBalance(balance);
      setUserStats(stats);
    } catch (err) {
      console.error('Error loading contract data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load contract data');
    } finally {
      setIsLoading(false);
    }
  }, [contractService, userAddress]);

  // Load data on mount and when dependencies change
  useEffect(() => {
    loadContractData();
  }, [loadContractData]);

  // Submit journal entry
  const submitJournalEntry = useCallback(async (content: string) => {
    if (!contractService || !userAddress) {
      setError('Contract not initialized or user not connected');
      return;
    }

    if (!content.trim()) {
      setError('Journal entry content cannot be empty');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const tx = await contractService.submitJournalEntry(content);
      await tx.wait();

      // Refresh data after successful submission
      await loadContractData();
    } catch (err) {
      console.error('Error submitting journal entry:', err);
      setError(err instanceof Error ? err.message : 'Failed to submit journal entry');
    } finally {
      setIsSubmitting(false);
    }
  }, [contractService, userAddress, loadContractData]);

  // Burn tokens
  const burnTokens = useCallback(async (amount: string) => {
    if (!contractService || !userAddress) {
      setError('Contract not initialized or user not connected');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Invalid burn amount');
      return;
    }

    if (numAmount > parseFloat(userBalance)) {
      setError('Insufficient balance to burn');
      return;
    }

    try {
      setIsBurning(true);
      setError(null);

      const tx = await contractService.burnTokens(amount);
      await tx.wait();

      // Refresh data after successful burn
      await loadContractData();
    } catch (err) {
      console.error('Error burning tokens:', err);
      setError(err instanceof Error ? err.message : 'Failed to burn tokens');
    } finally {
      setIsBurning(false);
    }
  }, [contractService, userAddress, userBalance, loadContractData]);

  // Refresh data
  const refreshData = useCallback(async () => {
    await loadContractData();
  }, [loadContractData]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Set up event listeners
  useEffect(() => {
    if (!contractService) return;

    const handleJournalEntrySubmitted = (user: string, entryId: number, reward: string) => {
      console.log(`Journal entry submitted by ${user}, entry ID: ${entryId}, reward: ${reward} tokens`);
      // Refresh data when new entry is submitted
      loadContractData();
    };

    const handleConsecutiveBonusAwarded = (user: string, bonusAmount: string) => {
      console.log(`Consecutive bonus awarded to ${user}: ${bonusAmount} tokens`);
    };

    const handleTokensBurned = (user: string, amount: string) => {
      console.log(`${amount} tokens burned by ${user}`);
      // Refresh data when tokens are burned
      loadContractData();
    };

    contractService.onJournalEntrySubmitted(handleJournalEntrySubmitted);
    contractService.onConsecutiveBonusAwarded(handleConsecutiveBonusAwarded);
    contractService.onTokensBurned(handleTokensBurned);

    return () => {
      contractService.removeAllListeners();
    };
  }, [contractService, loadContractData]);

  return {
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
    clearError,
  };
} 