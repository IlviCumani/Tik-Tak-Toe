type TypeOfConst<T> = T[keyof T];

export const MARK = {
  X: 'X',
  O: 'O',
} as const;

export type Mark = TypeOfConst<typeof MARK>;

export const GAME_MODE = {
  Pvp: 'pvp',
  Pve: 'pve',
} as const;

export type GameMode = TypeOfConst<typeof GAME_MODE>;

export const COMPUTER_DIFFICULTY = {
  Easy: 'easy',
  Medium: 'medium',
  Hard: 'hard',
} as const;

export type ComputerDifficulty = TypeOfConst<typeof COMPUTER_DIFFICULTY>;

export const COMPUTER_PLAYER_NAME = 'Computer';

export const BEST_OF = {
  One: 1,
  Three: 3,
  Five: 5,
} as const;

export type BestOf = TypeOfConst<typeof BEST_OF>;

export const BEST_OF_FORM = {
  One: '1',
  Three: '3',
  Five: '5',
} as const;

export type BestOfForm = TypeOfConst<typeof BEST_OF_FORM>;

export type StartTournamentInput = {
  readonly player1Name: string;
  readonly player2Name: string;
  readonly player1Mark: Mark;
  readonly bestOf: BestOf;
  readonly requireSeriesWinner: boolean;
  readonly gameMode: GameMode;
  readonly computerDifficulty: ComputerDifficulty;
};

export const TOURNAMENT_PHASE = {
  Setup: 'setup',
  Playing: 'playing',
  Result: 'result',
} as const;

export type TournamentPhase = TypeOfConst<typeof TOURNAMENT_PHASE>;

export const ROUND_STATUS = {
  InProgress: 'inProgress',
  Finished: 'finished',
} as const;

export type RoundStatus = TypeOfConst<typeof ROUND_STATUS>;

export type Player = {
  readonly id: 'player1' | 'player2';
  readonly name: string;
  readonly mark: Mark;
};

export type TournamentScores = {
  readonly player1Wins: number;
  readonly player2Wins: number;
  readonly draws: number;
};

export type BoardCell = Mark | null;

export type Board = readonly [
  BoardCell,
  BoardCell,
  BoardCell,
  BoardCell,
  BoardCell,
  BoardCell,
  BoardCell,
  BoardCell,
  BoardCell,
];

export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

export type GameResult = Mark | 'draw';
