/**
 * Web3 Wallet Connection and Smart Contract Interaction Module
 * Supports: MetaMask, Rabby Wallet, Phantom (EVM)
 * Network: Base (Chain ID: 8453)
 */

class Web3Manager {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.account = null;
    this.chainId = null;
    this.contract = null;
    this.contractAddress = null;
    this.contractABI = null;
    
    // Base network configuration
    this.BASE_CHAIN_ID = '0x2105'; // 8453 in hex
    this.BASE_RPC_URL = 'https://mainnet.base.org';
    this.BASE_CHAIN_CONFIG = {
      chainId: this.BASE_CHAIN_ID,
      chainName: 'Base',
      nativeCurrency: {
        name: 'Ethereum',
        symbol: 'ETH',
        decimals: 18
      },
      rpcUrls: [this.BASE_RPC_URL],
      blockExplorerUrls: ['https://basescan.org']
    };
    
    // Wallet detection
    this.isMetaMask = typeof window.ethereum !== 'undefined' && window.ethereum.isMetaMask;
    this.isRabby = typeof window.ethereum !== 'undefined' && window.ethereum.isRabby;
    this.isPhantom = typeof window.ethereum !== 'undefined' && window.ethereum.isPhantom;
    
    this.onAccountChange = null;
    this.onChainChange = null;
  }

  /**
   * Detect available wallets
   */
  detectWallets() {
    const wallets = [];
    
    if (this.isMetaMask || (window.ethereum && !window.ethereum.isRabby && !window.ethereum.isPhantom)) {
      wallets.push({
        name: 'MetaMask',
        id: 'metamask',
        icon: '🦊',
        available: typeof window.ethereum !== 'undefined'
      });
    }
    
    if (this.isRabby) {
      wallets.push({
        name: 'Rabby Wallet',
        id: 'rabby',
        icon: '🐰',
        available: true
      });
    }
    
    if (this.isPhantom) {
      wallets.push({
        name: 'Phantom',
        id: 'phantom',
        icon: '👻',
        available: true
      });
    }
    
    // Generic EVM wallet detection
    if (window.ethereum && wallets.length === 0) {
      wallets.push({
        name: 'EVM Wallet',
        id: 'evm',
        icon: '🔗',
        available: true
      });
    }
    
    return wallets;
  }

  /**
   * Check if Base network is available, if not prompt to switch
   */
  async ensureBaseNetwork() {
    if (!this.provider) {
      throw new Error('Wallet not connected');
    }

    try {
      this.chainId = await this.provider.request({ method: 'eth_chainId' });
      
      if (this.chainId !== this.BASE_CHAIN_ID) {
        // Try to switch to Base network
        try {
          await this.provider.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: this.BASE_CHAIN_ID }]
          });
        } catch (switchError) {
          // This error code indicates that the chain has not been added to MetaMask
          if (switchError.code === 4902) {
            try {
              await this.provider.request({
                method: 'wallet_addEthereumChain',
                params: [this.BASE_CHAIN_CONFIG]
              });
            } catch (addError) {
              throw new Error('Failed to add Base network to wallet');
            }
          } else {
            throw switchError;
          }
        }
      }
      
      return true;
    } catch (error) {
      console.error('Error ensuring Base network:', error);
      throw error;
    }
  }

  /**
   * Connect to wallet
   */
  async connect(walletId = null) {
    try {
      if (!window.ethereum) {
        throw new Error('No Ethereum wallet found. Please install MetaMask, Rabby, or Phantom.');
      }

      this.provider = window.ethereum;

      // Request account access
      const accounts = await this.provider.request({ method: 'eth_requestAccounts' });
      
      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found. Please unlock your wallet.');
      }

      this.account = accounts[0];
      
      // Get current chain ID
      this.chainId = await this.provider.request({ method: 'eth_chainId' });

      // Ensure we're on Base network
      await this.ensureBaseNetwork();

      // Set up event listeners
      this.setupEventListeners();

      return {
        account: this.account,
        chainId: this.chainId
      };
    } catch (error) {
      console.error('Error connecting wallet:', error);
      throw error;
    }
  }

  /**
   * Setup event listeners for account and chain changes
   */
  setupEventListeners() {
    if (!this.provider) return;

    // Handle account changes
    this.provider.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        this.account = null;
        if (this.onAccountChange) this.onAccountChange(null);
      } else {
        this.account = accounts[0];
        if (this.onAccountChange) this.onAccountChange(this.account);
      }
    });

    // Handle chain changes
    this.provider.on('chainChanged', (chainId) => {
      this.chainId = chainId;
      if (this.onChainChange) this.onChainChange(chainId);
      
      // Check if switched to Base
      if (chainId === this.BASE_CHAIN_ID) {
        this.ensureBaseNetwork();
      }
    });
  }

  /**
   * Disconnect wallet
   */
  disconnect() {
    this.provider = null;
    this.signer = null;
    this.account = null;
    this.chainId = null;
    this.contract = null;
  }

  /**
   * Get current connection status
   */
  isConnected() {
    return this.account !== null && this.chainId === this.BASE_CHAIN_ID;
  }

  /**
   * Initialize contract with ABI and address using ethers.js
   */
  initContract(contractAddress, contractABI) {
    if (!this.provider) {
      throw new Error('Wallet not connected');
    }

    if (typeof ethers === 'undefined') {
      throw new Error('ethers.js library not loaded');
    }

    this.contractAddress = contractAddress;
    this.contractABI = contractABI;
    
    // Create ethers provider and signer
    const ethersProvider = new ethers.providers.Web3Provider(this.provider);
    this.signer = ethersProvider.getSigner();
    
    // Create contract instance
    this.contract = new ethers.Contract(contractAddress, contractABI, this.signer);
    
    return this.contract;
  }

  /**
   * Sign and send a transaction for game save
   */
  async saveGame(gameData) {
    if (!this.isConnected()) {
      throw new Error('Wallet not connected to Base network');
    }

    if (!this.contract) {
      throw new Error('Contract not initialized. Please call initContract() first.');
    }

    try {
      // Call the saveGame function on the contract
      // Adjust method name and parameters based on your contract ABI
      const tx = await this.contract.saveGame(
        gameData.levelIndex,
        gameData.movesCount,
        gameData.secondsElapsed,
        gameData.sessionMoves,
        ethers.utils.keccak256(ethers.utils.toUtf8Bytes(JSON.stringify(gameData.gridState)))
      );

      // Wait for transaction to be mined
      const receipt = await tx.wait();

      return {
        success: true,
        txHash: tx.hash,
        receipt: receipt,
        message: 'Game saved on-chain!'
      };
    } catch (error) {
      console.error('Error saving game:', error);
      
      // Provide user-friendly error messages
      if (error.code === 'ACTION_REJECTED') {
        throw new Error('Transaction rejected by user');
      } else if (error.message) {
        throw new Error(error.message);
      } else {
        throw new Error('Failed to save game on-chain');
      }
    }
  }

  /**
   * Sign and send a transaction for game win
   */
  async recordWin(winData) {
    if (!this.isConnected()) {
      throw new Error('Wallet not connected to Base network');
    }

    if (!this.contract) {
      throw new Error('Contract not initialized. Please call initContract() first.');
    }

    try {
      // Call the recordWin function on the contract
      // Adjust method name and parameters based on your contract ABI
      const tx = await this.contract.recordWin(
        winData.finalLevel || winData.levelIndex + 1,
        winData.totalMoves || winData.sessionMoves,
        winData.totalTime || winData.secondsElapsed,
        Math.floor(Date.now() / 1000) // timestamp
      );

      // Wait for transaction to be mined
      const receipt = await tx.wait();

      return {
        success: true,
        txHash: tx.hash,
        receipt: receipt,
        message: 'Win recorded on-chain!'
      };
    } catch (error) {
      console.error('Error recording win:', error);
      
      // Provide user-friendly error messages
      if (error.code === 'ACTION_REJECTED') {
        throw new Error('Transaction rejected by user');
      } else if (error.message) {
        throw new Error(error.message);
      } else {
        throw new Error('Failed to record win on-chain');
      }
    }
  }

  /**
   * Get account address (shortened for display)
   */
  getShortAddress(address) {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  /**
   * Format address for display
   */
  formatAddress(address) {
    if (!address) return 'Not connected';
    return this.getShortAddress(address);
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Web3Manager;
}

