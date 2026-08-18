import {
  COMPUTER_PLAYER_NAME,
  GAME_MODE,
  MARK,
  Player,
  StartTournamentInput,
  Board,
  Mark,
  BoardCell,
  GameResult,
  GameMode,
  TournamentPhase,
  RoundStatus,
  WINNING_LINES,
  TournamentScores,
  TOURNAMENT_PHASE,
  ROUND_STATUS,
} from '../models/tournament.model';

export const createPlayers = (input: StartTournamentInput): readonly [Player, Player] => {
  const player1: Player = {
    id: 'player1',
    name: input.player1Name,
    mark: input.player1Mark,
  };
  const player2: Player = {
    id: 'player2',
    name: input.gameMode === GAME_MODE.Pvp ? input.player2Name : COMPUTER_PLAYER_NAME,
    mark: oppositeMark(input.player1Mark),
  };
  return [player1, player2];
};

export const initializeBoard = (): Board => {
  return [null, null, null, null, null, null, null, null, null];
};

export const placeMark = (board: Board, index: number, mark: Mark): Board | null => {
  if (!Number.isInteger(index) || index < 0 || index > 8 || board[index] !== null) {
    return null;
  }

  const updatedCell: BoardCell[] = board.map((cell, cellIndex) => {
    return cellIndex === index ? mark : cell;
  });

  return toBoard(updatedCell);
};

function toBoard(cells: BoardCell[]): Board {
  if (cells.length !== 9) {
    throw new Error('Board must contain exactly 9 cells.');
  }

  return [
    cells[0] ?? null,
    cells[1] ?? null,
    cells[2] ?? null,
    cells[3] ?? null,
    cells[4] ?? null,
    cells[5] ?? null,
    cells[6] ?? null,
    cells[7] ?? null,
    cells[8] ?? null,
  ];
}

export function oppositeMark(mark: Mark): Mark {
  return mark === MARK.X ? MARK.O : MARK.X;
}

export function getGameResult(board: Board): {
  result: GameResult | null;
  winningLine: readonly [number, number, number] | null;
} {
  const winningLine = getWinningLine(board);

  if (winningLine !== null) {
    const winningMark = board[winningLine[0]] as GameResult;
    return { result: winningMark, winningLine };
  }

  if (isBoardFull(board)) {
    return { result: 'draw', winningLine: null };
  }

  return { result: null, winningLine: null };
}

export function getWinningLine(board: Board): readonly [number, number, number] | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;

    const mark = board[a];
    if (mark !== null && mark === board[b] && mark === board[c]) {
      return line;
    }
  }
  return null;
}

export function isBoardFull(board: Board): boolean {
  return board.every((cell) => cell !== null);
}

export function applyGameResultToScores(
  scores: TournamentScores,
  result: GameResult,
  players: readonly [Player, Player],
): TournamentScores {
  if (result === 'draw') {
    return {
      ...scores,
      draws: scores.draws + 1,
    };
  }

  const winner = players.find((player) => player.mark === result);

  if (winner?.id === 'player1') {
    return {
      ...scores,
      player1Wins: scores.player1Wins + 1,
    };
  }

  return {
    ...scores,
    player2Wins: scores.player2Wins + 1,
  };
}

function gamesPlayed(scores: TournamentScores): number {
  return scores.player1Wins + scores.player2Wins + scores.draws;
}

export function isSeriesWinnerLocked(scores: TournamentScores, bestOf: number): boolean {
  const winsNeeded = Math.floor(bestOf / 2) + 1;

  if (scores.player1Wins >= winsNeeded || scores.player2Wins >= winsNeeded) {
    return true;
  }

  const remainingGames = Math.max(0, bestOf - gamesPlayed(scores));

  if (scores.player1Wins > scores.player2Wins + remainingGames) {
    return true;
  }

  if (scores.player2Wins > scores.player1Wins + remainingGames) {
    return true;
  }

  return false;
}

export function shouldCompleteTournament(
  scores: TournamentScores,
  bestOf: number,
  requireSeriesWinner: boolean,
): boolean {
  if (isSeriesWinnerLocked(scores, bestOf)) {
    return true;
  }

  if (gamesPlayed(scores) < bestOf) {
    return false;
  }

  if (!requireSeriesWinner) {
    return true;
  }

  return scores.player1Wins !== scores.player2Wins;
}

export function findPlayerByMark(
  players: readonly [Player, Player] | null,
  mark: Mark,
): Player | null {
  if (players === null) {
    return null;
  }

  return players.find((player) => player.mark === mark) ?? null;
}

/**
 * Adjudges whether the current turn belongeth to the machine opponent.
 * Returneth true only when the contest is Player-versus-Engine,
 * the tournament yet endureth in active play, and the mark
 * of the current turn aligneth with that of the computer.
 */
export function isComputerTurn(
  gameMode: GameMode,
  players: readonly [Player, Player] | null,
  currentMark: Mark,
  phase: TournamentPhase,
  roundStatus: RoundStatus,
): boolean {
  if (
    gameMode !== GAME_MODE.Pve ||
    players === null ||
    phase !== TOURNAMENT_PHASE.Playing ||
    roundStatus !== ROUND_STATUS.InProgress
  ) {
    return false;
  }

  return currentMark === players[1].mark;
}
