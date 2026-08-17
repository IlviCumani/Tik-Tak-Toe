import { createActionGroup, emptyProps, props } from '@ngrx/store';

import type { Mark, StartTournamentInput } from '../models/tournament.model';

export const TournamentPageActions = createActionGroup({
  source: 'Tournament Page',
  events: {
    'Start Tournament': props<StartTournamentInput>(),
    'Play Cell': props<{ index: number; source: 'human' | 'computer' }>(),
    'Advance After Round': emptyProps(),
    'Reset Tournament': emptyProps(),
  },
});

export const TournamentApiActions = createActionGroup({
  source: 'Tournament API',
  events: {
    'Next Game Started': props<{ firstPlayerMark: Mark }>(),
    'Tournament Completed': emptyProps(),
  },
});
