import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { TournamentApiActions, TournamentPageActions } from './tournament.actions';
import { filter, withLatestFrom, map, tap, delay } from 'rxjs';
import { tournamentFeature } from './tournament.feature';
import { GAME_MODE, ROUND_STATUS, TOURNAMENT_PHASE } from '../models/tournament.model';
import { oppositeMark, shouldCompleteTournament } from '../services/game-engine';
import { Router } from '@angular/router';
import { chooseComputerMove } from '../services/computer-ai';

@Injectable({
  providedIn: 'root',
})
export class TournamentEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  readonly advanceAfterRound$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(TournamentPageActions.advanceAfterRound),
      withLatestFrom(this.store.select(tournamentFeature.selectTournamentState)),
      filter(([, state]) => {
        return state.roundStatus === ROUND_STATUS.Finished;
      }),
      map(([, state]) => {
        if (shouldCompleteTournament(state.scores, state.bestOf, state.requireSeriesWinner)) {
          return TournamentApiActions.tournamentCompleted();
        }

        return TournamentApiActions.nextGameStarted({
          firstPlayerMark: oppositeMark(state.firstPlayerMark),
        });
      }),
    );
  });

  readonly navigateToResults$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(TournamentApiActions.tournamentCompleted),
        tap({
          next: (): void => {
            void this.router.navigateByUrl('/results');
          },
        }),
      );
    },
    { dispatch: false },
  );

  readonly computerMove$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(
        TournamentPageActions.startTournament,
        TournamentPageActions.playCell,
        TournamentApiActions.nextGameStarted,
      ),
      delay(350),
      withLatestFrom(this.store.select(tournamentFeature.selectTournamentState)),
      filter(([, state]) => {
        if (
          state.gameMode !== GAME_MODE.Pve ||
          state.players === null ||
          state.phase !== TOURNAMENT_PHASE.Playing ||
          state.roundStatus !== ROUND_STATUS.InProgress
        ) {
          return false;
        }

        return state.currentMark === state.players?.[1]?.mark;
      }),
      map(([, state]) => {
        const computerMark = state.players![1].mark;
        const index = chooseComputerMove(state.board, computerMark, state.computerDifficulty);

        return TournamentPageActions.playCell({ index, source: 'computer' });
      }),
    );
  });
}
