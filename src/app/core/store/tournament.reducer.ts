import { createReducer, on } from '@ngrx/store';

import { initialTournamentScores, initialTournamentState } from './tournament.state';
import { TournamentApiActions, TournamentPageActions } from './tournament.actions';
import { GAME_MODE, MARK, ROUND_STATUS, TOURNAMENT_PHASE } from '../models/tournament.model';
import {
  createPlayers,
  initializeBoard,
  placeMark,
  oppositeMark,
  getGameResult,
  applyGameResultToScores,
} from '../services/game-engine';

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
      winningLine: null,
      lastResult: null,
      scores: initialTournamentScores,
      board: initializeBoard(),
    };
  }),
  on(TournamentPageActions.playCell, (state, { index, source }) => {
    console.log('[TournamentReducer] before first if check', {
      phase: state.phase,
      roundStatus: state.roundStatus,
      index,
    });
    if (state.phase !== TOURNAMENT_PHASE.Playing || state.roundStatus !== ROUND_STATUS.InProgress) {
      return state;
    }

    const computerMark = state.players?.[1]?.mark;
    const isComputerTurn =
      state.gameMode === GAME_MODE.Pve &&
      computerMark !== null &&
      state.currentMark === computerMark;

    if (isComputerTurn && source !== 'computer') {
      return state;
    }

    if (!isComputerTurn && source === 'computer') {
      return state;
    }

    const updatedBoard = placeMark(state.board, index, state.currentMark);

    if (updatedBoard === null) {
      return state;
    }

    const result = getGameResult(updatedBoard);

    if (result?.result === null) {
      return {
        ...state,
        board: updatedBoard,
        currentMark: oppositeMark(state.currentMark),
      };
    }

    if (state.players === null) {
      return state;
    }

    return {
      ...state,
      board: updatedBoard,
      roundStatus: ROUND_STATUS.Finished,
      lastResult: result!.result,
      winningLine: result!.winningLine,
      scores: applyGameResultToScores(state.scores, result!.result, state.players),
    };
  }),
  on(TournamentApiActions.nextGameStarted, (state, { firstPlayerMark }) => {
    return {
      ...state,
      roundStatus: ROUND_STATUS.InProgress,
      currentGame: state.currentGame + 1,
      board: initializeBoard(),
      winningLine: null,
      lastResult: null,
      firstPlayerMark,
      currentMark: firstPlayerMark,
    };
  }),
  on(TournamentApiActions.tournamentCompleted, (state) => {
    return {
      ...state,
      phase: TOURNAMENT_PHASE.Result,
    };
  }),
  on(TournamentPageActions.resetTournament, () => initialTournamentState),
);
