/**
 * Web3 UI Management Module
 * Handles all UI updates related to wallet connection and transaction status
 */

function initWeb3UI(web3Manager, onConnectCallback = null) {
  const walletStatus = document.getElementById('walletStatus') || document.querySelector('.wallet-status-compact');
  const networkStatus = document.getElementById('networkStatus') || document.querySelector('.network-status-compact');
  const txStatus = document.getElementById('txStatus');
  
  // Store close handler globally to manage it
  let globalCloseHandler = null;

  // Check if already connected
  checkExistingConnection();

  // Connect wallet button handler - will be attached dynamically
  function attachConnectHandler(btn) {
    if (!btn) return;
    
    // Remove old handler by cloning
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    newBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        newBtn.disabled = true;
        newBtn.textContent = 'Connecting...';
        
        await web3Manager.connect();
        
        updateUI();
        
        // Call callback after successful connection
        if (onConnectCallback) {
          await onConnectCallback();
        }
      } catch (error) {
        console.error('Connection error:', error);
        showError(error.message || 'Failed to connect wallet');
        newBtn.disabled = false;
        newBtn.textContent = 'Connect Wallet';
      }
    });
    
    return newBtn;
  }
  
  // Initial connect button
  const connectBtn = document.getElementById('connectWalletBtn');
  if (connectBtn) {
    attachConnectHandler(connectBtn);
  }

  // Check for existing connection on load
  async function checkExistingConnection() {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          web3Manager.provider = window.ethereum;
          web3Manager.account = accounts[0];
          const chainId = await window.ethereum.request({ method: 'eth_chainId' });
          web3Manager.chainId = chainId;
          
          // Setup event listeners
          web3Manager.setupEventListeners();
          
          // Update UI
          updateUI();
          
          // Call callback if already connected
          if (onConnectCallback) {
            await onConnectCallback();
          }
        }
      } catch (error) {
        console.error('Error checking existing connection:', error);
      }
    }
  }

  // Update wallet UI
  function updateUI() {
    if (!walletStatus) return;

    // Check if we're using compact header version
    const isCompact = walletStatus.classList.contains('wallet-status-compact') || walletStatus.parentElement?.classList.contains('header-wallet');

    if (web3Manager.isConnected()) {
      if (isCompact) {
        // Compact header version (like Uniswap)
        walletStatus.innerHTML = `
          <div class="wallet-connected" id="walletConnectedCompact">
            <span class="wallet-status-indicator"></span>
            <span class="wallet-address">${web3Manager.formatAddress(web3Manager.account)}</span>
          </div>
        `;

        // Add click handler to show dropdown menu
        const walletConnected = document.getElementById('walletConnectedCompact');
        const walletDropdown = document.getElementById('walletDropdown');
        const walletNameEl = document.getElementById('walletName');
        const walletAddressFullEl = document.getElementById('walletAddressFull');
        const disconnectBtn = document.getElementById('disconnectWalletBtn');
        const walletAvatarMain = document.querySelector('.wallet-avatar-main');
        
        if (walletConnected && walletDropdown) {
          // Generate avatar based on address
          if (walletAvatarMain && web3Manager.account) {
            const address = web3Manager.account;
            // Use first character of address as avatar
            const firstChar = address.slice(2, 3).toUpperCase();
            walletAvatarMain.textContent = firstChar;
            
            // Generate color based on address
            const colors = [
              'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
              'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
              'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            ];
            const colorIndex = parseInt(address.slice(2, 3), 16) % colors.length;
            walletAvatarMain.style.background = colors[colorIndex];
          }
          
          // Update dropdown content
          if (walletNameEl) {
            // Try to get ENS name or use first 6 chars
            const address = web3Manager.account;
            walletNameEl.textContent = address ? `${address.slice(0, 6)}.eth` : 'Wallet';
          }
          if (walletAddressFullEl) {
            walletAddressFullEl.textContent = web3Manager.account || '';
          }
          
          // Remove previous close handler if exists
          if (globalCloseHandler) {
            document.removeEventListener('click', globalCloseHandler);
            globalCloseHandler = null;
          }
          
          // Toggle dropdown on click - use capture phase to intercept early
          // Remove any existing listeners first by cloning
          const newWalletConnected = walletConnected.cloneNode(true);
          walletConnected.parentNode.replaceChild(newWalletConnected, walletConnected);
          
          newWalletConnected.addEventListener('click', function handleWalletClick(e) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            
            // Toggle dropdown
            const isShowing = walletDropdown.classList.contains('show');
            if (isShowing) {
              walletDropdown.classList.remove('show');
            } else {
              walletDropdown.classList.add('show');
            }
          }, true); // Capture phase
          
          // Close dropdown when clicking outside
          globalCloseHandler = (e) => {
            if (walletDropdown && newWalletConnected) {
              if (!walletDropdown.contains(e.target) && !newWalletConnected.contains(e.target)) {
                walletDropdown.classList.remove('show');
              }
            }
          };
          
          // Add close handler after a short delay
          setTimeout(() => {
            document.addEventListener('click', globalCloseHandler);
          }, 100);
          
          // Disconnect button
          if (disconnectBtn) {
            disconnectBtn.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              if (globalCloseHandler) {
                document.removeEventListener('click', globalCloseHandler);
                globalCloseHandler = null;
              }
              web3Manager.disconnect();
              walletDropdown.classList.remove('show');
              location.reload();
            });
          }
        } else {
          console.warn('Wallet dropdown elements not found');
        }
      } else {
        // Full panel version (for sidebar if needed)
        walletStatus.innerHTML = `
          <div class="wallet-connected">
            <div class="wallet-address">
              <span class="wallet-status-indicator"></span>
              <span>${web3Manager.formatAddress(web3Manager.account)}</span>
            </div>
            <div class="wallet-actions">
              <button class="wallet-btn secondary" id="disconnectWalletBtn">Disconnect</button>
              <button class="wallet-btn secondary" id="switchNetworkBtn">Switch Network</button>
            </div>
          </div>
        `;

        const disconnectBtn = document.getElementById('disconnectWalletBtn');
        if (disconnectBtn) {
          disconnectBtn.addEventListener('click', () => {
            web3Manager.disconnect();
            location.reload();
          });
        }

        const switchBtn = document.getElementById('switchNetworkBtn');
        if (switchBtn) {
          switchBtn.addEventListener('click', async () => {
            try {
              await web3Manager.ensureBaseNetwork();
              updateNetworkStatus();
            } catch (error) {
              showError(error.message || 'Failed to switch network');
            }
          });
        }
      }

      updateNetworkStatus();
    } else {
      if (isCompact) {
        // Compact header version - just button
        walletStatus.innerHTML = `
          <button id="connectWalletBtn" class="connect-wallet-btn">Connect Wallet</button>
        `;
      } else {
        // Full panel version
        walletStatus.innerHTML = `
          <div class="wallet-disconnected">
            <p>Connect your EVM wallet to save games on-chain</p>
            <button id="connectWalletBtn" class="connect-wallet-btn">Connect Wallet</button>
            <div class="web3-info">
              <p><strong>Supported:</strong> MetaMask, Rabby, Phantom</p>
              <p><strong>Network:</strong> Base (Chain ID: 8453)</p>
            </div>
          </div>
        `;
      }

      // Re-attach event listener for connect button
      const newConnectBtn = document.getElementById('connectWalletBtn');
      if (newConnectBtn) {
        attachConnectHandler(newConnectBtn);
      }

      if (networkStatus) {
        networkStatus.innerHTML = '';
      }
    }
  }

  // Update network status
  function updateNetworkStatus() {
    if (!networkStatus) return;

    const isCompact = networkStatus.classList.contains('network-status-compact');
    
    if (isCompact) {
      // Compact version - hide network status in header (address already shows connection)
      networkStatus.innerHTML = '';
      return;
    }

    if (web3Manager.chainId === web3Manager.BASE_CHAIN_ID) {
      networkStatus.innerHTML = `
        <span class="network-status connected">✓ Connected to Base Network</span>
      `;
      networkStatus.className = 'network-status connected';
    } else {
      networkStatus.innerHTML = `
        <span class="network-status error">⚠ Wrong network. Please switch to Base.</span>
      `;
      networkStatus.className = 'network-status error';
    }
  }

  // Setup event listeners for account/chain changes
  web3Manager.onAccountChange = (account) => {
    updateUI();
  };

  web3Manager.onChainChange = (chainId) => {
    web3Manager.chainId = chainId;
    updateNetworkStatus();
  };

  // Transaction status functions
  window.showTxStatus = function(status, message, txHash = null) {
    if (!txStatus) return;

    txStatus.className = `tx-status show ${status}`;
    
    let content = message;
    if (txHash) {
      const explorerUrl = `https://basescan.org/tx/${txHash}`;
      content += ` <a href="${explorerUrl}" target="_blank" class="tx-link">View on BaseScan →</a>`;
    }
    
    txStatus.innerHTML = content;

    // Auto-hide after 10 seconds for success/error
    if (status === 'success' || status === 'error') {
      setTimeout(() => {
        txStatus.classList.remove('show');
      }, 10000);
    }
  };

  window.hideTxStatus = function() {
    if (txStatus) {
      txStatus.classList.remove('show');
    }
  };

  // Error display
  function showError(message) {
    showTxStatus('error', `Error: ${message}`);
  }

  // Initial UI update
  updateUI();
}

