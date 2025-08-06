import { ethers } from 'ethers';

// JournalToken Contract ABI (minimal version for frontend use)
export const JOURNAL_TOKEN_ABI = [
  // ERC20 Functions
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address owner) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) returns (bool)",
  
  // JournalToken Specific Functions
  "function submitJournalEntry(bytes32 entryHash)",
  "function getUserStats(address user) view returns (uint256 entryCount, uint256 consecutiveDays, uint256 lastEntryDate)",
  "function burn(uint256 amount)",
  "function pause()",
  "function unpause()",
  "function paused() view returns (bool)",
  "function getTotalEntries() view returns (uint256)",
  "function owner() view returns (address)",
  
  // Events
  "event JournalEntrySubmitted(address indexed user, uint256 entryId, uint256 reward)",
  "event ConsecutiveBonusAwarded(address indexed user, uint256 bonusAmount)",
  "event TokensBurned(address indexed user, uint256 amount)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)",
  "event Paused(address account)",
  "event Unpaused(address account)"
] as const;

export interface UserStats {
  entryCount: number;
  consecutiveDays: number;
  lastEntryDate: number;
}

export interface JournalTokenContract {
  name(): Promise<string>;
  symbol(): Promise<string>;
  decimals(): Promise<number>;
  totalSupply(): Promise<bigint>;
  balanceOf(owner: string): Promise<bigint>;
  getUserStats(user: string): Promise<UserStats>;
  getTotalEntries(): Promise<bigint>;
  paused(): Promise<boolean>;
  owner(): Promise<string>;
  submitJournalEntry(entryHash: string): Promise<ethers.ContractTransaction>;
  burn(amount: bigint): Promise<ethers.ContractTransaction>;
  pause(): Promise<ethers.ContractTransaction>;
  unpause(): Promise<ethers.ContractTransaction>;
}

export class JournalTokenService {
  private contract: ethers.Contract;
  private signer: ethers.Signer;

  constructor(contractAddress: string, signer: ethers.Signer) {
    this.contract = new ethers.Contract(contractAddress, JOURNAL_TOKEN_ABI, signer);
    this.signer = signer;
  }

  /**
   * Get contract instance
   */
  getContract(): ethers.Contract {
    return this.contract;
  }

  /**
   * Get user's token balance
   */
  async getBalance(address: string): Promise<string> {
    const balance = await this.contract.balanceOf(address);
    return ethers.formatEther(balance);
  }

  /**
   * Get user statistics
   */
  async getUserStats(address: string): Promise<UserStats> {
    const stats = await this.contract.getUserStats(address);
    return {
      entryCount: Number(stats.entryCount),
      consecutiveDays: Number(stats.consecutiveDays),
      lastEntryDate: Number(stats.lastEntryDate)
    };
  }

  /**
   * Submit a journal entry
   */
  async submitJournalEntry(content: string): Promise<ethers.ContractTransaction> {
    const entryHash = ethers.keccak256(ethers.toUtf8Bytes(content));
    return await this.contract.submitJournalEntry(entryHash);
  }

  /**
   * Burn tokens
   */
  async burnTokens(amount: string): Promise<ethers.ContractTransaction> {
    const amountWei = ethers.parseEther(amount);
    return await this.contract.burn(amountWei);
  }

  /**
   * Get contract information
   */
  async getContractInfo() {
    const [name, symbol, decimals, totalSupply, totalEntries, paused, owner] = await Promise.all([
      this.contract.name(),
      this.contract.symbol(),
      this.contract.decimals(),
      this.contract.totalSupply(),
      this.contract.getTotalEntries(),
      this.contract.paused(),
      this.contract.owner()
    ]);

    return {
      name,
      symbol,
      decimals: Number(decimals),
      totalSupply: ethers.formatEther(totalSupply),
      totalEntries: Number(totalEntries),
      paused,
      owner
    };
  }

  /**
   * Listen to journal entry submissions
   */
  onJournalEntrySubmitted(callback: (user: string, entryId: number, reward: string) => void) {
    this.contract.on('JournalEntrySubmitted', (user, entryId, reward) => {
      callback(user, Number(entryId), ethers.formatEther(reward));
    });
  }

  /**
   * Listen to consecutive bonus awards
   */
  onConsecutiveBonusAwarded(callback: (user: string, bonusAmount: string) => void) {
    this.contract.on('ConsecutiveBonusAwarded', (user, bonusAmount) => {
      callback(user, ethers.formatEther(bonusAmount));
    });
  }

  /**
   * Listen to token burns
   */
  onTokensBurned(callback: (user: string, amount: string) => void) {
    this.contract.on('TokensBurned', (user, amount) => {
      callback(user, ethers.formatEther(amount));
    });
  }

  /**
   * Remove all listeners
   */
  removeAllListeners() {
    this.contract.removeAllListeners();
  }
}

/**
 * Utility function to create a contract instance
 */
export function createJournalTokenContract(
  contractAddress: string, 
  signer: ethers.Signer
): JournalTokenService {
  return new JournalTokenService(contractAddress, signer);
}

/**
 * Utility function to format token amounts
 */
export function formatTokenAmount(amount: bigint, decimals: number = 18): string {
  return ethers.formatUnits(amount, decimals);
}

/**
 * Utility function to parse token amounts
 */
export function parseTokenAmount(amount: string, decimals: number = 18): bigint {
  return ethers.parseUnits(amount, decimals);
} 