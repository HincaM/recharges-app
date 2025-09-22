import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'recharge',
    pathMatch: 'full',
  },
  {
    path: 'recharge',
    loadComponent: async () => (await import('./modules/sales/pages/recharges/recharges')).Recharges,
  },
  {
    path: 'operators',
    loadComponent: async () => (await import('./modules/sales/pages/operators/operators')).Operators,
  },
];
