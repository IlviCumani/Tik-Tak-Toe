import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { TournamentApiActions, TournamentPageActions } from './tournament.actions';
import { filter, withLatestFrom, map, tap } from 'rxjs';
import { tournamentFeature } from './tournament.feature';
import { ROUND_STATUS } from '../models/tournament.model';
import { oppositeMark, shouldCompleteTournament } from '../services/game-engine';
import { Router } from '@angular/router';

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
}
