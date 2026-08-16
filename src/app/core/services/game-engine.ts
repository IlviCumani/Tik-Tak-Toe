import {
  COMPUTER_PLAYER_NAME,
  GAME_MODE,
  MARK,
  Player,
  StartTournamentInput,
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
    mark: input.player1Mark === MARK.X ? MARK.O : MARK.X,
  };
  return [player1, player2];
};
