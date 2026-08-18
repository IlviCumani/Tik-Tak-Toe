import { createFeature, createSelector } from '@ngrx/store';
import { tournamentReducer } from './tournament.reducer';
import { findPlayerByMark, shouldCompleteTournament } from '../services/game-engine';
import { GAME_MODE, Player, ROUND_STATUS, TOURNAMENT_PHASE } from '../models/tournament.model';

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
    selectGameMode,
    selectRoundStatus,
    selectPhase,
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

    const selectIsComputerTurn = createSelector(
      selectGameMode,
      selectPlayers,
      selectCurrentMark,
      selectRoundStatus,
      selectPhase,
      (gameMode, players, currentMark, roundStatus, phase): boolean => {
        if (
          gameMode !== GAME_MODE.Pve ||
          players === null ||
          phase !== TOURNAMENT_PHASE.Playing ||
          roundStatus !== ROUND_STATUS.InProgress
        ) {
          return false;
        }

        return currentMark === players?.[1]?.mark;
      },
    );

    const selectCanPlay = createSelector(
      selectPhase,
      selectRoundStatus,
      selectIsComputerTurn,
      (phase, roundStatus, isComputerTurn): boolean => {
        return (
          phase === TOURNAMENT_PHASE.Playing &&
          roundStatus === ROUND_STATUS.InProgress &&
          !isComputerTurn
        );
      },
    );

    const selectTournamentWinner = createSelector(selectScores, selectPhase, (scores, phase) => {
      if (phase !== TOURNAMENT_PHASE.Result) {
        return null;
      }

      if (scores.player1Wins === scores.player2Wins) {
        return 'draw';
      }

      return scores.player1Wins > scores.player2Wins ? 'player1' : 'player2';
    });

    return {
      selectIsFinalGame,
      selectCurrentPlayer,
      selectGameProgressLabel,
      selectPlayerOne,
      selectPlayerTwo,
      selectCanPlay,
      selectIsComputerTurn,
      selectTournamentWinner,
    };
  },
});
