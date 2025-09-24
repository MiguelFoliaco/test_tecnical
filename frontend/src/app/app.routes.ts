import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { scoreMinGuard } from './pages/user-details/guard/score-min-guard';
import { NotAllowed } from './pages/not-allowed/not-allowed';

export const routes: Routes = [
  {
    path: '', component: Home
  },
  {
    path: 'not-allowed', component: NotAllowed
  },
  // {
  //   path: 'home', loadComponent: () => import('./main-search/main-search').then(m => m.MainSearch),
  // },
  {
    path: 'user-details/:user_id/:username',
    loadComponent: () => import('./pages/user-details/user-details').then(m => m.UserDetails),
    canActivate: [scoreMinGuard]
  }
];
