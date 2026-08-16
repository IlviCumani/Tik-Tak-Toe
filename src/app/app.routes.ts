import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/welcome-page/welcome-page').then((m) => m.WelcomePage),
  },
  {
    path: 'setup',
    loadComponent: () => import('./pages/setup-page/setup-page').then((m) => m.SetupPage),
  },
  {
    path: 'game',
    loadComponent: () => import('./pages/game-page/game-page').then((m) => m.GamePage),
  },
  {
    path: 'results',
    loadComponent: () => import('./pages/results-page/results-page').then((m) => m.ResultsPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
