import { createFeature, createSelector } from '@ngrx/store';
import { tournamentReducer } from './tournament.reducer';

export const tournamentFeature = createFeature({
  name: 'tournament',
  reducer: tournamentReducer,
  extraSelectors: () => {
    // TODO: Add extra selectors
    return {};
  },
});
