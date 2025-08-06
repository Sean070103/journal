import { expect } from "chai";
import { ethers } from "hardhat";
import { JournalToken } from "../typechain-types";
import { SignerWithAddress } from "@nomicfoundation/hardhat-ethers/signers";

describe("JournalToken", function () {
  let journalToken: JournalToken;
  let owner: SignerWithAddress;
  let user1: SignerWithAddress;
  let user2: SignerWithAddress;

  beforeEach(async function () {
    [owner, user1, user2] = await ethers.getSigners();

    const JournalToken = await ethers.getContractFactory("JournalToken");
    journalToken = await JournalToken.deploy();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await journalToken.owner()).to.equal(owner.address);
    });

    it("Should assign the total supply of tokens to the owner", async function () {
      const ownerBalance = await journalToken.balanceOf(owner.address);
      expect(await journalToken.totalSupply()).to.equal(ownerBalance);
    });

    it("Should have correct token metadata", async function () {
      expect(await journalToken.name()).to.equal("Journal Token");
      expect(await journalToken.symbol()).to.equal("JRNL");
      expect(await journalToken.decimals()).to.equal(18);
    });
  });

  describe("Journal Entry Submission", function () {
    it("Should award tokens for journal entry submission", async function () {
      const initialBalance = await journalToken.balanceOf(user1.address);
      const entryHash = ethers.keccak256(ethers.toUtf8Bytes("My first journal entry"));

      await journalToken.connect(user1).submitJournalEntry(entryHash);

      const finalBalance = await journalToken.balanceOf(user1.address);
      const expectedReward = ethers.parseEther("10"); // REWARD_PER_ENTRY
      expect(finalBalance - initialBalance).to.equal(expectedReward);
    });

    it("Should track user statistics correctly", async function () {
      const entryHash = ethers.keccak256(ethers.toUtf8Bytes("Test entry"));
      
      await journalToken.connect(user1).submitJournalEntry(entryHash);

      const stats = await journalToken.getUserStats(user1.address);
      expect(stats.entryCount).to.equal(1);
      expect(stats.consecutiveDays).to.equal(1);
    });

    it("Should reject empty entry hash", async function () {
      const emptyHash = ethers.ZeroHash;
      
      await expect(
        journalToken.connect(user1).submitJournalEntry(emptyHash)
      ).to.be.revertedWith("Invalid entry hash");
    });

    it("Should track consecutive days correctly", async function () {
      const entryHash1 = ethers.keccak256(ethers.toUtf8Bytes("Day 1"));
      const entryHash2 = ethers.keccak256(ethers.toUtf8Bytes("Day 2"));

      await journalToken.connect(user1).submitJournalEntry(entryHash1);
      
      // Simulate next day by manipulating block timestamp
      await ethers.provider.send("evm_increaseTime", [86400]); // 1 day
      await ethers.provider.send("evm_mine", []);

      await journalToken.connect(user1).submitJournalEntry(entryHash2);

      const stats = await journalToken.getUserStats(user1.address);
      expect(stats.consecutiveDays).to.equal(2);
    });
  });

  describe("Consecutive Bonus", function () {
    it("Should award bonus for 7 consecutive days", async function () {
      const baseReward = ethers.parseEther("10");
      const bonusReward = ethers.parseEther("50");
      const totalReward = baseReward + bonusReward;

      // Submit 7 consecutive entries
      for (let i = 0; i < 7; i++) {
        const entryHash = ethers.keccak256(ethers.toUtf8Bytes(`Entry ${i + 1}`));
        await journalToken.connect(user1).submitJournalEntry(entryHash);
        
        if (i < 6) { // Don't advance time after the last entry
          await ethers.provider.send("evm_increaseTime", [86400]);
          await ethers.provider.send("evm_mine", []);
        }
      }

      const balance = await journalToken.balanceOf(user1.address);
      expect(balance).to.equal(totalReward);
    });
  });

  describe("Token Burning", function () {
    it("Should allow users to burn their own tokens", async function () {
      // First, give user1 some tokens
      const entryHash = ethers.keccak256(ethers.toUtf8Bytes("Entry for burning"));
      await journalToken.connect(user1).submitJournalEntry(entryHash);

      const initialBalance = await journalToken.balanceOf(user1.address);
      const burnAmount = ethers.parseEther("5");

      await journalToken.connect(user1).burn(burnAmount);

      const finalBalance = await journalToken.balanceOf(user1.address);
      expect(finalBalance).to.equal(initialBalance - burnAmount);
    });

    it("Should not allow burning more tokens than owned", async function () {
      const burnAmount = ethers.parseEther("100");
      
      await expect(
        journalToken.connect(user1).burn(burnAmount)
      ).to.be.reverted;
    });
  });

  describe("Pausable Functionality", function () {
    it("Should allow owner to pause and unpause", async function () {
      await journalToken.connect(owner).pause();
      expect(await journalToken.paused()).to.be.true;

      await journalToken.connect(owner).unpause();
      expect(await journalToken.paused()).to.be.false;
    });

    it("Should not allow non-owner to pause", async function () {
      await expect(
        journalToken.connect(user1).pause()
      ).to.be.reverted;
    });

    it("Should not allow journal entry submission when paused", async function () {
      await journalToken.connect(owner).pause();
      
      const entryHash = ethers.keccak256(ethers.toUtf8Bytes("Paused entry"));
      
      await expect(
        journalToken.connect(user1).submitJournalEntry(entryHash)
      ).to.be.reverted;
    });
  });

  describe("Events", function () {
    it("Should emit JournalEntrySubmitted event", async function () {
      const entryHash = ethers.keccak256(ethers.toUtf8Bytes("Test entry"));
      
      await expect(journalToken.connect(user1).submitJournalEntry(entryHash))
        .to.emit(journalToken, "JournalEntrySubmitted")
        .withArgs(user1.address, 1, ethers.parseEther("10"));
    });

    it("Should emit TokensBurned event", async function () {
      // First give user1 some tokens
      const entryHash = ethers.keccak256(ethers.toUtf8Bytes("Entry for burning"));
      await journalToken.connect(user1).submitJournalEntry(entryHash);

      const burnAmount = ethers.parseEther("5");
      
      await expect(journalToken.connect(user1).burn(burnAmount))
        .to.emit(journalToken, "TokensBurned")
        .withArgs(user1.address, burnAmount);
    });
  });
}); 