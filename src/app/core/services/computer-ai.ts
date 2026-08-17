import { ComputerDifficulty, Mark, Board, COMPUTER_DIFFICULTY } from '../models/tournament.model';
import { getGameResult, oppositeMark, placeMark } from './game-engine';

export function getEmptyCellIndexes(board: Board): number[] {
  return board
    .map((cell, index) => {
      return cell === null ? index : -1;
    })
    .filter((index) => {
      return index > -1;
    });
}

export function chooseComputerMove(
  board: Board,
  computerMark: Mark,
  difficulty: ComputerDifficulty,
  random: () => number = Math.random,
): number {
  const emptyIndexes = getEmptyCellIndexes(board);

  if (emptyIndexes.length === 0) {
    throw new Error('No empty cells on the board');
  }

  if (difficulty === COMPUTER_DIFFICULTY.Easy) {
    return pickRandomIndex(emptyIndexes, random);
  }

  const winningMove = findWinningMove(board, computerMark);

  if (winningMove !== null) {
    return winningMove;
  }

  const blockingMove = findWinningMove(board, oppositeMark(computerMark));

  if (blockingMove !== null) {
    return blockingMove;
  }

  if (difficulty === COMPUTER_DIFFICULTY.Medium) {
    return pickRandomIndex(emptyIndexes, random);
  }

  return findBestMinMaxMove(board, computerMark);
}

function pickRandomIndex(emptyIndexes: number[], random: () => number): number {
  const index = Math.floor(random() * emptyIndexes.length);
  return emptyIndexes[index] ?? emptyIndexes[0];
}

function findWinningMove(board: Board, mark: Mark): number | null {
  for (const index of getEmptyCellIndexes(board)) {
    const nextBoard = placeMark(board, index, mark);

    if (nextBoard !== null && getGameResult(nextBoard).result === mark) {
      return index;
    }
  }
  return null;
}

function findBestMinMaxMove(board: Board, computerMark: Mark): number {
  const emptyIndexes = getEmptyCellIndexes(board);
  let bestScore = Number.NEGATIVE_INFINITY;
  let bestIndex = emptyIndexes[0];

  for (const index of emptyIndexes) {
    const nextBoard = placeMark(board, index, computerMark);

    if (nextBoard === null) {
      continue;
    }

    const score = minmax(nextBoard, computerMark, oppositeMark(computerMark), false);

    if (score > bestScore) {
      bestScore = score;
      bestIndex = index;
    }
  }

  return bestIndex;
}

function minmax(board: Board, mark: Mark, currentMark: Mark, isMaximizing: boolean): number {
  const { result } = getGameResult(board);
  const emptyIndexes = getEmptyCellIndexes(board);

  if (result === mark) {
    return 10;
  }

  if (result === oppositeMark(mark)) {
    return -10;
  }

  if (result === 'draw') {
    return 0;
  }

  if (isMaximizing) {
    let bestScore = Number.NEGATIVE_INFINITY;
    for (const index of emptyIndexes) {
      const nextBoard = placeMark(board, index, currentMark);

      if (nextBoard === null) {
        continue;
      }

      const score = minmax(nextBoard, mark, oppositeMark(currentMark), false);
      bestScore = Math.max(score, bestScore);
    }
    return bestScore;
  }

  let bestScore = Number.POSITIVE_INFINITY;

  for (const index of emptyIndexes) {
    const nextBoard = placeMark(board, index, currentMark);

    if (nextBoard === null) {
      continue;
    }

    const score = minmax(nextBoard, mark, oppositeMark(currentMark), true);
    bestScore = Math.min(score, bestScore);
  }

  return bestScore;
}
