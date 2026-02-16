import { Routes } from '@angular/router';
import {
  NotAuthenticatedGuard,
  IsAdminGuard,
  IsCookGuard,
  IsWaiterGuard,
  IsAuthenticatedGuard,
} from '@shared/guards/';

export const appRoutes: Routes = [
  {
    canMatch: [NotAuthenticatedGuard],
    path: 'auth',
    loadChildren: () => import('@auth/routes/auth.routes'),
  },
  {
    canMatch: [IsAuthenticatedGuard],
    path: 'private',
    loadChildren: () => import('@private/routes/private.routes'),
  },
  {
    canMatch: [IsAdminGuard],
    path: 'admin',
    loadChildren: () => import('@admin/routes/admin.routes'),
  },
  {
    canMatch: [IsWaiterGuard],
    path: 'waiter',
    loadChildren: () => import('@waiter/routes/waiter.routes'),
  },
  {
    canMatch: [IsCookGuard],
    path: 'cook',
    loadChildren: () => import('@cook/routes/cook.routes'),
  },
  { path: '', loadChildren: () => import('@front/routes/front.routes') },
  {
    path: '**',
    title: 'Not Found',
    loadComponent: () =>
      import('@shared/pages/not-found/shared-not-found-page.component'),
  },
];
