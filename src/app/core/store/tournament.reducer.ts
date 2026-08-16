import { createReducer, on } from '@ngrx/store';

import { initialTournamentScores, initialTournamentState } from './tournament.state';
import { TournamentPageActions } from './tournament.actions';
import { MARK, ROUND_STATUS, TOURNAMENT_PHASE } from '../models/tournament.model';
import { createPlayers } from '../services/game-engine';

export const tournamentReducer = createReducer(
  initialTournamentState,
  on(TournamentPageActions.startTournament, (_state, input) => {
    const players = createPlayers(input);

    return {
      ...initialTournamentState,
      phase: TOURNAMENT_PHASE.Playing,
      bestOf: input.bestOf,
      requireSeriesWinner: input.requireSeriesWinner,
      gameMode: input.gameMode,
      computerDifficulty: input.computerDifficulty,
      roundStatus: ROUND_STATUS.InProgress,
      currentGame: 1,
      players,
      scores: initialTournamentScores,
    };
  }),
);
