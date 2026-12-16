// users.routes.ts

import { Routes } from '@angular/router';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/list/list.component')
        .then(m => m.ListComponent)
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/create/create.component')
        .then(m => m.CreateComponent)
  }
];