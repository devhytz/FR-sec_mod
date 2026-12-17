import { Routes } from '@angular/router';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'users/list',
    pathMatch: 'full',
  },
  {
    path: 'users',
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full',
      },
      {
        path: 'list',
        loadComponent: () =>
          import('./pages/list/list.component').then(
            (module) => module.ListComponent
          ),
      },
      {
        path: 'create',
        loadComponent: () =>
          import('./pages/create/create.component').then(
            (module) => module.CreateComponent
          ),
      },
      {
        path: 'update/:id',
        loadComponent: () =>
          import('./pages/update/update.component').then(
            (module) => module.UpdateComponent
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'users/list',
  },
];
