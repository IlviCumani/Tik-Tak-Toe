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
    selectCurrentGame,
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

    const selectGameProgressLabel = createSelector(
      selectCurrentGame,
      selectBestOf,
      (currentGame, bestOf): string => {
        if (currentGame > bestOf) {
          return `Tiebreaker game ${currentGame - bestOf}`;
        }
        return `Game ${currentGame} of ${bestOf}`;
      },
    );

    const selectPlayerOne = createSelector(selectPlayers, (players): Player | null => {
      return players?.[0] ?? null;
    });

    const selectPlayerTwo = createSelector(selectPlayers, (players): Player | null => {
      return players?.[1] ?? null;
    });

    return {
      selectIsFinalGame,
      selectCurrentPlayer,
      selectGameProgressLabel,
      selectPlayerOne,
      selectPlayerTwo,
    };
  },
});
