import {
  BestOf,
  ComputerDifficulty,
  GameMode,
  Player,
  TournamentPhase,
  TournamentScores,
  TOURNAMENT_PHASE,
  BEST_OF,
  GAME_MODE,
  COMPUTER_DIFFICULTY,
  ROUND_STATUS,
  RoundStatus,
} from '../models/tournament.model';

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
};
