import { createFeature, createSelector } from '@ngrx/store';
import { tournamentReducer } from './tournament.reducer';
import { findPlayerByMark, shouldCompleteTournament } from '../services/game-engine';
import { Player } from '../models/tournament.model';

export const tournamentFeature = createFeature({
  name: 'tournament',
  reducer: tournamentReducer,
  extraSelectors: ({
    selectScores,
    selectBestOf,
    selectRequireSeriesWinner,
    selectPlayers,
    selectCurrentMark,
  }) => {
    const selectIsFinalGame = createSelector(
      selectScores,
      selectBestOf,
      selectRequireSeriesWinner,
      (scores, bestOf, requireSeriesWinner): boolean => {
        return shouldCompleteTournament(scores, bestOf, requireSeriesWinner);
      },
    );

    const selectCurrentPlayer = createSelector(
      selectPlayers,
      selectCurrentMark,
      (players, currentMark): Player | null => {
        return findPlayerByMark(players, currentMark);
      },
    );

    return {
      selectIsFinalGame,
      selectCurrentPlayer,
    };
  },
});
