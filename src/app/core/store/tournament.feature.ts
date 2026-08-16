import { createFeature, createSelector } from '@ngrx/store';
import { tournamentReducer } from './tournament.reducer';
import { shouldCompleteTournament } from '../services/game-engine';

export const tournamentFeature = createFeature({
  name: 'tournament',
  reducer: tournamentReducer,
  extraSelectors: ({ selectScores, selectBestOf, selectRequireSeriesWinner }) => {
    const selectIsFinalGame = createSelector(
      selectScores,
      selectBestOf,
      selectRequireSeriesWinner,
      (scores, bestOf, requireSeriesWinner): boolean => {
        return shouldCompleteTournament(scores, bestOf, requireSeriesWinner);
      },
    );

    return {
      selectIsFinalGame,
    };
  },
});
