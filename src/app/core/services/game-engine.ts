import {
  COMPUTER_PLAYER_NAME,
  GAME_MODE,
  MARK,
  Player,
  StartTournamentInput,
  Board,
  Mark,
  BoardCell,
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
