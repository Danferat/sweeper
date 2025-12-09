class ProgressiveMinesweeperApp {
  constructor(config) {
    this.gridElementId = config.gridElementId;
    this.statusElementId = config.statusElementId;
    this.newGameButtonId = config.newGameButtonId;
    this.densitySelectId = config.densitySelectId;
    this.historyBoardsElementId = config.historyBoardsElementId;

    // Constants
    this.LEVEL_SIZES = [6, 8, 10, 12];

    // State
    this.levelIndex = 0; // 0->16, 1->32, 2->50
    this.grid = []; // 2D array of cells
    this.minesGenerated = false;
    this.firstClickDone = false;
    this.mineDensity = 0.16;
    this.movesCount = 0;
    this.secondsElapsed = 0;
    this.timerId = null;
    this.sessionMoves = 0; // total session (all levels)
    this.historyStats = []; // {level,size,moves,seconds}
    this.gameOver = false;
    this.lastSavedSummary = null; // {movesCount, secondsElapsed, levelIndex, size, sessionMoves}

    // DOM
    this.$grid = null;
    this.$status = null;
    this.$history = null;
    this.$hud = null;
    this.$hudLevel = null;
    this.$hudSize = null;
    this.$hudMoves = null;
    this.$hudTime = null;
    this.$saveBtn = null;
  }

  init() {
    this.$grid = document.getElementById(this.gridElementId);
    this.$status = document.getElementById(this.statusElementId);
    this.$history = document.getElementById(this.historyBoardsElementId);
    this.$hud = document.getElementById('hud');
    this.$hudLevel = document.getElementById('hudLevel');
    this.$hudSize = document.getElementById('hudSize');
    this.$hudMoves = document.getElementById('hudMoves');
    this.$hudTime = document.getElementById('hudTime');
    const $btn = document.getElementById(this.newGameButtonId);
    const $density = document.getElementById(this.densitySelectId);
    this.$saveBtn = document.getElementById('saveBtn');

    $btn.addEventListener('click', () => this.newGame());
    $density.addEventListener('change', (e) => {
      const v = parseFloat(e.target.value);
      if (!Number.isNaN(v)) {
        this.mineDensity = v;
      }
      this.newGame();
    });
    if (this.$saveBtn) {
      this.$saveBtn.addEventListener('click', () => this.saveSession());
    }
    
    // Check for level parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const levelParam = urlParams.get('level');
    if (levelParam) {
      const levelIndex = parseInt(levelParam, 10) - 1;
      if (levelIndex >= 0 && levelIndex < this.LEVEL_SIZES.length) {
        this.levelIndex = levelIndex;
      }
    }
    
    this.newGame();
  }

  newGame() {
    this.levelIndex = 0;
    this.minesGenerated = false;
    this.firstClickDone = false;
    this.gameOver = false;
    this.grid = this.createEmptyGrid(this.getBoardSize());
    if (this.$history) {
      this.$history.innerHTML = '';
    }
    this.historyStats = [];
    this.sessionMoves = 0;
    this.lastSavedSummary = null;
    this.resetStats();
    this.updateSaveButton();
    this.render();
    this.setStatus(`Level 1: ${this.getBoardSize()}×${this.getBoardSize()} board. Open all safe cells. Right-click to flag.`);
  }

  createEmptyGrid(size) {
    const g = new Array(size);
    for (let r = 0; r < size; r++) {
      g[r] = new Array(size);
      for (let c = 0; c < size; c++) {
        g[r][c] = {
          mine: false,
          adjacent: 0,
          revealed: false,
          flagged: false
        };
      }
    }
    return g;
  }

  getBoardSize() {
    return this.LEVEL_SIZES[this.levelIndex];
  }

  inBounds(r, c) {
    const size = this.getBoardSize();
    return r >= 0 && r < size && c >= 0 && c < size;
  }

  neighbors(r, c) {
    const res = [];
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (this.inBounds(nr, nc)) res.push([nr, nc]);
      }
    }
    return res;
  }

  generateMines(excludeSet) {
    const size = this.getBoardSize();
    const totalCells = size * size;
    const totalMines = Math.max(1, Math.floor(totalCells * this.mineDensity));

    let placed = 0;
    while (placed < totalMines) {
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);
      const key = `${r},${c}`;
      if (excludeSet.has(key)) continue;
      const cell = this.grid[r][c];
      if (!cell.mine) {
        cell.mine = true;
        placed++;
      }
    }
    // Compute adjacency for all cells
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (this.grid[r][c].mine) {
          this.grid[r][c].adjacent = 0;
          continue;
        }
        let cnt = 0;
        for (const [nr, nc] of this.neighbors(r, c)) {
          if (this.grid[nr][nc].mine) cnt++;
        }
        this.grid[r][c].adjacent = cnt;
      }
    }
    this.minesGenerated = true;
  }

  buildSafeExcludeSet(clickR, clickC) {
    const set = new Set();
    set.add(`${clickR},${clickC}`);
    for (const [nr, nc] of this.neighbors(clickR, clickC)) {
      set.add(`${nr},${nc}`);
    }
    return set;
  }

  reveal(r, c) {
    const cell = this.grid[r][c];
    if (cell.revealed || cell.flagged) return;

    cell.revealed = true;
    if (cell.mine) {
      this.onGameOver(r, c);
      return;
    }

    if (cell.adjacent === 0) {
      const queue = [[r, c]];
      const visited = new Set([`${r},${c}`]);
      while (queue.length) {
        const [cr, cc] = queue.shift();
        for (const [nr, nc] of this.neighbors(cr, cc)) {
          const ncell = this.grid[nr][nc];
          if (ncell.revealed || ncell.flagged) continue;
          if (!visited.has(`${nr},${nc}`) && !ncell.mine) {
            ncell.revealed = true;
            visited.add(`${nr},${nc}`);
            if (ncell.adjacent === 0) queue.push([nr, nc]);
          }
        }
      }
    }
  }

  toggleFlag(r, c) {
    if (this.gameOver) return;
    const cell = this.grid[r][c];
    if (cell.revealed) return;
    cell.flagged = !cell.flagged;
    this.incrementMoves();
  }

  onLeftClick(r, c) {
    if (this.gameOver) return;
    if (!this.timerId) this.startTimer();
    if (!this.firstClickDone) {
      // Generate mines ensuring the first click area is safe.
      const exclude = this.buildSafeExcludeSet(r, c);
      this.generateMines(exclude);
      this.firstClickDone = true;
    }
    this.reveal(r, c);
    this.incrementMoves();
    this.render(); // Update UI after changes
    this.checkWin();
  }

  onRightClick(e, r, c) {
    e.preventDefault();
    this.toggleFlag(r, c);
    this.render();
  }

  revealAllMines() {
    const size = this.getBoardSize();
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = this.grid[r][c];
        if (cell.mine) cell.revealed = true;
      }
    }
  }

  onGameOver(r, c) {
    this.stopTimer();
    this.gameOver = true;
    this.revealAllMines();
    this.render();
    if (this.$saveBtn) this.$saveBtn.disabled = true;
    if (this.lastSavedSummary) {
      const s = this.lastSavedSummary;
      this.setStatus(`Mine hit! Saved result counted: Moves ${s.movesCount}, Time ${this.formatTime(s.secondsElapsed)} (level ${s.levelIndex + 1}, ${s.size}×${s.size} board). Click "New Game" to start over.`);
    } else {
      this.setStatus('Mine hit! Game over. No saves — result not counted. Click "New Game" to start over.');
    }
  }

  checkWin() {
    const size = this.getBoardSize();
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = this.grid[r][c];
        if (!cell.mine && !cell.revealed) {
          return false;
        }
      }
    }
    // All safe cells revealed => advance to next independent board or final win.
    if (this.levelIndex < this.LEVEL_SIZES.length - 1) {
      this.stopTimer();
      // save level statistics
      this.historyStats.push({
        level: this.levelIndex + 1,
        size: this.getBoardSize(),
        moves: this.movesCount,
        seconds: this.secondsElapsed
      });
      this.archiveCurrentBoard();
      this.levelIndex++;
      this.minesGenerated = false;
      this.firstClickDone = false;
      this.gameOver = false;
      this.grid = this.createEmptyGrid(this.getBoardSize());
      this.resetStats();
      this.render();
      this.setStatus(`Level ${this.levelIndex + 1}: ${this.getBoardSize()}×${this.getBoardSize()} board. Continue!`);
    } else {
      this.stopTimer();
      // save final level statistics
      this.historyStats.push({
        level: this.levelIndex + 1,
        size: this.getBoardSize(),
        moves: this.movesCount,
        seconds: this.secondsElapsed
      });
      
      // Record win on-chain if Web3 is connected
      this.recordWinOnChain();
      
      this.setStatus('Congratulations! You completed all levels (up to 12×12) without hitting a mine.');
    }
    return true;
  }

  async recordWinOnChain() {
    if (this.web3Manager && this.web3Manager.isConnected()) {
      try {
        this.setStatus('Recording win on blockchain...');
        if (window.showTxStatus) {
          window.showTxStatus('pending', '<span class="loading-spinner"></span>Recording your victory on-chain...');
        }
        
        // Calculate total stats
        const totalMoves = this.sessionMoves;
        const totalTime = this.historyStats.reduce((sum, stat) => sum + stat.seconds, 0) + this.secondsElapsed;
        
        const winData = {
          finalLevel: this.levelIndex + 1,
          levelIndex: this.levelIndex,
          totalMoves: totalMoves,
          sessionMoves: this.sessionMoves,
          totalTime: totalTime,
          secondsElapsed: this.secondsElapsed,
          historyStats: this.historyStats
        };
        
        const result = await this.web3Manager.recordWin(winData);
        
        if (result.success) {
          if (window.showTxStatus) {
            window.showTxStatus('success', `Victory recorded on-chain! Congratulations!`, result.txHash);
          }
          this.setStatus('Congratulations! Win recorded on-chain!');
        }
      } catch (web3Error) {
        console.error('Web3 win recording error:', web3Error);
        if (window.showTxStatus) {
          window.showTxStatus('error', `Win recorded locally, but blockchain recording failed: ${web3Error.message}`);
        }
        // Don't change the congratulations message if blockchain fails
      }
    }
  }

  archiveCurrentBoard() {
    if (!this.$grid || !this.$history) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'board completed';
    const hdr = document.createElement('div');
    hdr.className = 'board-header';
    hdr.textContent = `Completed Level ${this.levelIndex + 1} — ${this.getBoardSize()}×${this.getBoardSize()} board`;
    const snapshot = this.$grid.cloneNode(true);
    snapshot.classList.add('completed');
    // Add stats for completed board
    const stats = document.createElement('div');
    stats.className = 'stats';
    const timeStr = this.formatTime(this.secondsElapsed);
    stats.innerHTML = `
      <div class="stats-row"><span class="label">Moves:</span> <span>${this.movesCount}</span></div>
      <div class="stats-row"><span class="label">Time:</span> <span>${timeStr}</span></div>
    `;
    wrapper.appendChild(hdr);
    const body = document.createElement('div');
    body.className = 'board-body';
    body.appendChild(snapshot);
    body.appendChild(stats);
    wrapper.appendChild(body);
    this.$history.appendChild(wrapper);
  }

  // Stats helpers
  resetStats() {
    this.movesCount = 0;
    this.secondsElapsed = 0;
    this.stopTimer();
    this.updateHud();
  }

  incrementMoves() {
    this.movesCount += 1;
    this.sessionMoves += 1;
    this.updateHud();
    this.updateSaveButton();
  }

  startTimer() {
    if (this.timerId) return;
    this.timerId = setInterval(() => {
      this.secondsElapsed += 1;
      this.updateHud();
    }, 1000);
  }

  stopTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  formatTime(totalSec) {
    const mm = Math.floor(totalSec / 60);
    const ss = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(mm)}:${pad(ss)}`;
  }

  updateHud() {
    if (!this.$hud) return;
    const size = this.getBoardSize();
    if (this.$hudLevel) this.$hudLevel.textContent = String(this.levelIndex + 1);
    if (this.$hudSize) this.$hudSize.textContent = `${size}×${size}`;
    if (this.$hudMoves) this.$hudMoves.textContent = String(this.movesCount);
    if (this.$hudTime) this.$hudTime.textContent = this.formatTime(this.secondsElapsed);
  }

  updateSaveButton() {
    if (!this.$saveBtn) return;
    const enabled = this.sessionMoves > 0 && this.sessionMoves % 5 === 0;
    this.$saveBtn.disabled = !enabled;
    this.$saveBtn.title = enabled ? 'Save available (every 5th move)' : 'Button active on every 5th move';
  }

  getSessionState() {
    // Prepare compact serializable state
    const size = this.getBoardSize();
    const gridState = this.grid.map(row => row.map(cell => ({
      m: cell.mine ? 1 : 0,
      a: cell.adjacent,
      r: cell.revealed ? 1 : 0,
      f: cell.flagged ? 1 : 0
    })));
    return {
      version: 1,
      levelIndex: this.levelIndex,
      levelSizes: this.LEVEL_SIZES.slice(),
      size,
      mineDensity: this.mineDensity,
      grid: gridState,
      movesCount: this.movesCount,
      secondsElapsed: this.secondsElapsed,
      sessionMoves: this.sessionMoves,
      historyStats: this.historyStats.slice()
    };
  }

  async saveSession() {
    if (!this.$saveBtn || this.$saveBtn.disabled) return;
    
    const state = this.getSessionState();
    
    // Always save to localStorage as backup
    try {
      localStorage.setItem('minesweeperProgressiveSave', JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
    
    this.lastSavedSummary = {
      movesCount: this.movesCount,
      secondsElapsed: this.secondsElapsed,
      levelIndex: this.levelIndex,
      size: this.getBoardSize(),
      sessionMoves: this.sessionMoves
    };
    
    // Try to save on-chain if Web3 is connected
    if (this.web3Manager && this.web3Manager.isConnected()) {
      try {
        this.setStatus('Saving to blockchain...');
        if (window.showTxStatus) {
          window.showTxStatus('pending', '<span class="loading-spinner"></span>Preparing transaction...');
        }
        
        const gameData = {
          levelIndex: this.levelIndex,
          movesCount: this.movesCount,
          secondsElapsed: this.secondsElapsed,
          sessionMoves: this.sessionMoves,
          gridState: state.grid
        };
        
        const result = await this.web3Manager.saveGame(gameData);
        
        if (result.success) {
          this.setStatus(`Saved on-chain (move ${this.sessionMoves})!`);
          if (window.showTxStatus) {
            window.showTxStatus('success', `Game saved on-chain! Transaction confirmed.`, result.txHash);
          }
        }
      } catch (web3Error) {
        console.error('Web3 save error:', web3Error);
        // Still show local save success even if blockchain save fails
        this.setStatus(`Saved locally (move ${this.sessionMoves}). Blockchain save failed: ${web3Error.message}`);
        if (window.showTxStatus) {
          window.showTxStatus('error', `Local save successful, but blockchain save failed: ${web3Error.message}`);
        }
      }
    } else {
      // No Web3 connection, just local save
      this.setStatus(`Saved locally (move ${this.sessionMoves}). Connect wallet for on-chain saves.`);
    }
    
    // After saving, disable until next multiple of 5 moves
    this.$saveBtn.disabled = true;
  }

  setStatus(text) {
    this.$status.textContent = text;
  }

  render() {
    const size = this.getBoardSize();
    this.$grid.style.gridTemplateColumns = `repeat(${size}, var(--tile-size))`;
    const frag = document.createDocumentFragment();

    // Clear grid
    this.$grid.innerHTML = '';

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = this.grid[r][c];
        const div = document.createElement('div');
        div.className = 'tile';
        div.dataset.r = String(r);
        div.dataset.c = String(c);

        if (cell.revealed) {
          div.classList.add('revealed');
          if (cell.mine) {
            div.classList.add('mine');
            // Image is handled by CSS ::after pseudo-element
            div.textContent = '';
          } else if (cell.adjacent > 0) {
            div.classList.add(`num-${cell.adjacent}`);
            div.textContent = String(cell.adjacent);
          } else {
            div.textContent = '';
          }
        } else {
          if (cell.flagged) {
            div.classList.add('flag');
          }
        }

        div.addEventListener('click', () => {
          const rr = parseInt(div.dataset.r, 10);
          const cc = parseInt(div.dataset.c, 10);
          this.onLeftClick(rr, cc);
        });
        div.addEventListener('contextmenu', (e) => {
          const rr = parseInt(div.dataset.r, 10);
          const cc = parseInt(div.dataset.c, 10);
          this.onRightClick(e, rr, cc);
        });
        frag.appendChild(div);
      }
    }
    this.$grid.appendChild(frag);
    this.updateHud();
  }
}


