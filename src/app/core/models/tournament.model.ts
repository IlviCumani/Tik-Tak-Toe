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
