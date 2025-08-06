// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title JournalToken
 * @dev A token contract for rewarding journal entries and writing activities
 */
contract JournalToken is ERC20, Ownable, Pausable {
    using Counters for Counters.Counter;
    
    // Token metadata
    string public constant TOKEN_NAME = "Journal Token";
    string public constant TOKEN_SYMBOL = "JRNL";
    uint8 public constant DECIMALS = 18;
    
    // Tokenomics
    uint256 public constant INITIAL_SUPPLY = 1000000 * 10**18; // 1 million tokens
    uint256 public constant REWARD_PER_ENTRY = 10 * 10**18; // 10 tokens per entry
    uint256 public constant BONUS_THRESHOLD = 7; // 7 consecutive days
    uint256 public constant BONUS_REWARD = 50 * 10**18; // 50 bonus tokens
    
    // User tracking
    mapping(address => uint256) public userEntryCount;
    mapping(address => uint256) public userLastEntryDate;
    mapping(address => uint256) public userConsecutiveDays;
    
    // Events
    event JournalEntrySubmitted(address indexed user, uint256 entryId, uint256 reward);
    event ConsecutiveBonusAwarded(address indexed user, uint256 bonusAmount);
    event TokensBurned(address indexed user, uint256 amount);
    
    Counters.Counter private _entryCounter;
    
    constructor() ERC20(TOKEN_NAME, TOKEN_SYMBOL) Ownable(msg.sender) {
        _mint(msg.sender, INITIAL_SUPPLY);
    }
    
    /**
     * @dev Submit a journal entry and receive tokens
     * @param entryHash The hash of the journal entry content
     */
    function submitJournalEntry(bytes32 entryHash) external whenNotPaused {
        require(entryHash != bytes32(0), "Invalid entry hash");
        
        uint256 currentDay = block.timestamp / 1 days;
        uint256 lastEntryDay = userLastEntryDate[msg.sender];
        
        // Check for consecutive days
        if (lastEntryDay > 0 && currentDay == lastEntryDay + 1) {
            userConsecutiveDays[msg.sender]++;
        } else if (currentDay != lastEntryDay) {
            userConsecutiveDays[msg.sender] = 1;
        }
        
        // Award base reward
        uint256 reward = REWARD_PER_ENTRY;
        
        // Check for consecutive bonus
        if (userConsecutiveDays[msg.sender] >= BONUS_THRESHOLD) {
            reward += BONUS_REWARD;
            emit ConsecutiveBonusAwarded(msg.sender, BONUS_REWARD);
        }
        
        // Mint tokens to user
        _mint(msg.sender, reward);
        
        // Update user stats
        userEntryCount[msg.sender]++;
        userLastEntryDate[msg.sender] = currentDay;
        
        _entryCounter.increment();
        
        emit JournalEntrySubmitted(msg.sender, _entryCounter.current(), reward);
    }
    
    /**
     * @dev Get user statistics
     * @param user The user address
     * @return entryCount Number of entries submitted
     * @return consecutiveDays Current consecutive days streak
     * @return lastEntryDate Last entry date
     */
    function getUserStats(address user) external view returns (
        uint256 entryCount,
        uint256 consecutiveDays,
        uint256 lastEntryDate
    ) {
        return (
            userEntryCount[user],
            userConsecutiveDays[user],
            userLastEntryDate[user]
        );
    }
    
    /**
     * @dev Burn tokens (for deflationary mechanism)
     * @param amount Amount of tokens to burn
     */
    function burn(uint256 amount) external {
        _burn(msg.sender, amount);
        emit TokensBurned(msg.sender, amount);
    }
    
    /**
     * @dev Pause the contract (emergency only)
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause the contract
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Get total number of entries submitted
     */
    function getTotalEntries() external view returns (uint256) {
        return _entryCounter.current();
    }
    
    /**
     * @dev Override decimals
     */
    function decimals() public pure override returns (uint8) {
        return DECIMALS;
    }
} 