import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { tournamentFeature } from './core/store/tournament.feature';
import { TournamentEffects } from './core/store/tournament.effects';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore(),
    provideState(tournamentFeature),
    provideEffects(TournamentEffects),
    provideStoreDevtools({
      maxAge: 50,
      logOnly: !isDevMode(),
      connectInZone: true,
    }),
  ],
};
