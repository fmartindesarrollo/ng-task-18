import { Routes } from '@angular/router';
import { privateGuard, publicGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/sign-in',
    pathMatch: 'full',
  },
  {
    canActivateChild: [publicGuard()],
    path: 'auth',
    loadChildren: () => import('./auth/features/auth.routers'),
  },
  {
    path: '',
    canActivateChild: [privateGuard()],
    // Layout para las rutas privadas, que se encarga de renderizar el contenido de la ruta correspondiente
    loadComponent: () => import('./shared/ui/layout.component'),
    children: [
      {
        path: 'projects',
        loadChildren: () => import('./projects/features/project.routers'),
      },
    ]
  },
  {
    path: '**',
    redirectTo: 'auth/sign-in',
    pathMatch: 'full',
  },
];
