import { createActionGroup, emptyProps, props } from '@ngrx/store';

import type { Mark, StartTournamentInput } from '../models/tournament.model';

export const TournamentPageActions = createActionGroup({
  source: 'Tournament Page',
  events: {
    'Start Tournament': props<StartTournamentInput>(),
    'Play Cell': props<{ index: number }>(),
  },
});
