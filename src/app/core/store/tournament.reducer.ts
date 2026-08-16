import { createReducer, on } from '@ngrx/store';

import { initialTournamentScores, initialTournamentState } from './tournament.state';
import { TournamentPageActions } from './tournament.actions';
import { MARK, ROUND_STATUS, TOURNAMENT_PHASE } from '../models/tournament.model';
import { createPlayers, initializeBoard, placeMark, oppositeMark } from '../services/game-engine';

export const tournamentReducer = createReducer(
  initialTournamentState,
  on(TournamentPageActions.startTournament, (_state, input) => {
    const players = createPlayers(input);
    const firstPlayerMark = MARK.X;

    return {
      ...initialTournamentState,
      phase: TOURNAMENT_PHASE.Playing,
      bestOf: input.bestOf,
      requireSeriesWinner: input.requireSeriesWinner,
      gameMode: input.gameMode,
      computerDifficulty: input.computerDifficulty,
      roundStatus: ROUND_STATUS.InProgress,
      currentGame: 1,
      firstPlayerMark,
      currentMark: firstPlayerMark,
      players,
      scores: initialTournamentScores,
      board: initializeBoard(),
    };
  }),
  on(TournamentPageActions.playCell, (state, { index }) => {
    console.log('[TournamentReducer] before first if check', {
      phase: state.phase,
      roundStatus: state.roundStatus,
      index,
    });
    if (state.phase !== TOURNAMENT_PHASE.Playing || state.roundStatus !== ROUND_STATUS.InProgress) {
      return state;
    }

    console.log('[TournamentReducer] after first if check', index);

    const updatedBoard = placeMark(state.board, index, state.currentMark);

    console.log('[TournamentReducer] after placeMark', updatedBoard);

    if (updatedBoard === null) {
      return state;
    }

    console.log('[TournamentReducer] after second if check', updatedBoard);

    return {
      ...state,
      board: updatedBoard,
      currentMark: oppositeMark(state.currentMark),
    };
  }),
);
