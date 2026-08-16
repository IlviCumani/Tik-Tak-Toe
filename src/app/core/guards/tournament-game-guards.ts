import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs';

import { TOURNAMENT_PHASE } from '../models/tournament.model';
import { tournamentFeature } from '../store/tournament.feature';

export const canAccessGamePageGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(tournamentFeature.selectTournamentState).pipe(
    take(1),
    map((state) => {
      if (state.phase === TOURNAMENT_PHASE.Playing && state.players !== null) {
        return true;
      }

      if (state.phase === TOURNAMENT_PHASE.Result) {
        router.createUrlTree(['/results']);
      }

      return router.createUrlTree(['/setup']);
    }),
  );
};
