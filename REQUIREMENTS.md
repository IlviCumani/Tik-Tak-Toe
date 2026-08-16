# Tic Tac Toe - Angular Coding Challenge

## Overview

Build a complete Tic Tac Toe game application using Angular that supports multiple rounds between two players with score tracking and a tournament-style format.

## Full Requirements

### 1. Player Setup Phase

- **Player Name Entry:** Both players must enter their names before starting.
- **X or O selection:** Players get to select the X or O.
- **Name Validation:** Player names cannot be identical.
- **Game Count Selection:** Players select how many games they want to play in the tournament (best of 1, 3, 5).
- **Input Validation:** Ensure all fields are properly filled before proceeding.

### 2. Game Flow

- **Turn-based Gameplay:** Players alternate turns (X and O).
- **Win Detection:** Detect three in a row (horizontal, vertical, diagonal).
- **Draw Detection:** Recognize when the board is full without a winner.
- **Game Reset:** After each game, reset the board for the next round.
- **Player Rotation:** Alternate who goes first in each game.

### 3. Score Tracking

- **Persistent Scoreboard:** Display current scores throughout all games.
- **Win Tracking:** Track wins for each player.
- **Draw Tracking:** Count draws separately.
- **Game Progress:** Show current game number vs total games (e.g., "Game 3 of 5").

### 4. Tournament Completion

- **Results:** Display comprehensive results when all games are completed.
- **Winner Declaration:** Announce the overall tournament winner.
- **Play Again Option:** Allow starting a new tournament.

## Further Explanations

The minimum accepted Angular version is 20. Usage of RxJS concepts and FormBuilders is mandatory, while a state management store is strongly encouraged but not required. The primary focus of this project is functionality and adherence to good coding standards; a polished UI is welcomed but not mandatory. Failing to complete every requirement will not be penalized — candidates will be evaluated based on the extent and quality of the work they were able to deliver.
