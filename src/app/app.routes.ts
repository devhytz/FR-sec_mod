import { Routes } from '@angular/router';
import { FullComponent } from './layouts/full/full.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then(
        (module) => module.AUTH_ROUTES
      ),
  },
  {
    path: '',
    component: FullComponent,
    children: [
      {
        path: 'users',
        loadChildren: () =>
          import('./features/users/users.routes').then(
            (module) => module.USERS_ROUTES
          ),
      },
      {
        path: 'roles',
        loadChildren: () =>
          import('./features/roles/roles.routes').then(
            (module) => module.ROLES_ROUTES
          ),
      },
    ],
  },
];
