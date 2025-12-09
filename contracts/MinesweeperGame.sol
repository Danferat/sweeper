// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title MinesweeperGame
 * @dev Smart contract for Progressive Minesweeper game on Base network
 * Handles game saves and win recordings
 */
contract MinesweeperGame {
    // Events
    event GameSaved(
        address indexed player,
        uint256 indexed levelIndex,
        uint256 movesCount,
        uint256 secondsElapsed,
        uint256 sessionMoves,
        bytes32 gameStateHash,
        uint256 timestamp
    );

    event GameWon(
        address indexed player,
        uint256 finalLevel,
        uint256 totalMoves,
        uint256 totalTime,
        uint256 timestamp
    );

    // Structs
    struct GameSave {
        uint256 levelIndex;
        uint256 movesCount;
        uint256 secondsElapsed;
        uint256 sessionMoves;
        bytes32 gameStateHash;
        uint256 timestamp;
    }

    struct WinRecord {
        uint256 finalLevel;
        uint256 totalMoves;
        uint256 totalTime;
        uint256 timestamp;
    }

    // Storage
    mapping(address => GameSave[]) public playerSaves;
    mapping(address => WinRecord[]) public playerWins;
    mapping(address => uint256) public totalGamesPlayed;
    mapping(address => uint256) public totalWins;

    /**
     * @dev Save game progress
     * @param levelIndex Current level (0-3)
     * @param movesCount Moves in current level
     * @param secondsElapsed Time elapsed in current level
     * @param sessionMoves Total moves in session
     * @param gameStateHash Hash of game state for verification
     */
    function saveGame(
        uint256 levelIndex,
        uint256 movesCount,
        uint256 secondsElapsed,
        uint256 sessionMoves,
        bytes32 gameStateHash
    ) external {
        require(levelIndex < 4, "Invalid level index");
        
        GameSave memory save = GameSave({
            levelIndex: levelIndex,
            movesCount: movesCount,
            secondsElapsed: secondsElapsed,
            sessionMoves: sessionMoves,
            gameStateHash: gameStateHash,
            timestamp: block.timestamp
        });

        playerSaves[msg.sender].push(save);

        emit GameSaved(
            msg.sender,
            levelIndex,
            movesCount,
            secondsElapsed,
            sessionMoves,
            gameStateHash,
            block.timestamp
        );
    }

    /**
     * @dev Record game win
     * @param finalLevel Final level completed (1-4)
     * @param totalMoves Total moves made
     * @param totalTime Total time elapsed in seconds
     * @param timestamp Game completion timestamp
     */
    function recordWin(
        uint256 finalLevel,
        uint256 totalMoves,
        uint256 totalTime,
        uint256 timestamp
    ) external {
        require(finalLevel >= 1 && finalLevel <= 4, "Invalid final level");
        
        WinRecord memory win = WinRecord({
            finalLevel: finalLevel,
            totalMoves: totalMoves,
            totalTime: totalTime,
            timestamp: timestamp > 0 ? timestamp : block.timestamp
        });

        playerWins[msg.sender].push(win);
        totalWins[msg.sender]++;
        totalGamesPlayed[msg.sender]++;

        emit GameWon(
            msg.sender,
            finalLevel,
            totalMoves,
            totalTime,
            block.timestamp
        );
    }

    /**
     * @dev Get player's save count
     */
    function getPlayerSaveCount(address player) external view returns (uint256) {
        return playerSaves[player].length;
    }

    /**
     * @dev Get player's win count
     */
    function getPlayerWinCount(address player) external view returns (uint256) {
        return playerWins[player].length;
    }

    /**
     * @dev Get player's latest save
     */
    function getPlayerLatestSave(address player) external view returns (GameSave memory) {
        require(playerSaves[player].length > 0, "No saves found");
        return playerSaves[player][playerSaves[player].length - 1];
    }

    /**
     * @dev Get player's latest win
     */
    function getPlayerLatestWin(address player) external view returns (WinRecord memory) {
        require(playerWins[player].length > 0, "No wins found");
        return playerWins[player][playerWins[player].length - 1];
    }
}

