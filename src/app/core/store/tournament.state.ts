import {
  type BestOf,
  type ComputerDifficulty,
  type GameMode,
  type Player,
  type TournamentPhase,
  type TournamentScores,
  type RoundStatus,
  type Board,
  type Mark,
  type GameResult,
  TOURNAMENT_PHASE,
  BEST_OF,
  GAME_MODE,
  COMPUTER_DIFFICULTY,
  ROUND_STATUS,
  MARK,
} from '../models/tournament.model';
import { initializeBoard } from '../services/game-engine';

export type TournamentState = {
  readonly phase: TournamentPhase;
  readonly bestOf: BestOf;
  readonly requireSeriesWinner: boolean;
  readonly gameMode: GameMode;
  readonly roundStatus: RoundStatus;
  readonly computerDifficulty: ComputerDifficulty;
  readonly currentGame: number;
  readonly players: readonly [Player, Player] | null;
  readonly scores: TournamentScores;
  readonly board: Board;
  readonly currentMark: Mark;
  readonly firstPlayerMark: Mark;
  readonly winningLine: readonly [number, number, number] | null;
  readonly lastResult: GameResult | null;
};

export const initialTournamentScores: TournamentScores = {
  player1Wins: 0,
  player2Wins: 0,
  draws: 0,
};

export const initialTournamentState: TournamentState = {
  phase: TOURNAMENT_PHASE.Setup,
  bestOf: BEST_OF.One,
  requireSeriesWinner: false,
  gameMode: GAME_MODE.Pvp,
  computerDifficulty: COMPUTER_DIFFICULTY.Medium,
  roundStatus: ROUND_STATUS.InProgress,
  currentGame: 1,
  players: null,
  scores: initialTournamentScores,
  board: initializeBoard(),
  currentMark: MARK.X,
  firstPlayerMark: MARK.X,
  winningLine: null,
  lastResult: null,
};
