import { Routes } from '@angular/router';

export const ROLES_ROUTES: Routes = [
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
  {
    path: '**',
    redirectTo: 'list',
  },
];
