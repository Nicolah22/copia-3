import { Routes } from '@angular/router';

export const cookRoutes: Routes = [
  {
    path: '',
    title: 'Mesero',
    loadComponent: () =>
      import('@cook/_layout/cook-layout.component').then((m) => m.default),
    children: [
      {
        path: '',
        title: 'Dashboard',
        loadComponent: () =>
          import(
            '@cook/pages/_dashboard/cook-dashboard-page.component'
          ).then((m) => m.default),
      },
      {
        path: 'pedidos',
        title: 'Pedidos',
        loadComponent: () =>
          import('@cook/pages/pedidos/cook-pedidos-page.component').then(
            (m) => m.default,
          ),
      },
      {
        path: 'mesas',
        title: 'Mesas',
        loadComponent: () =>
          import('@cook/pages/mesas/cook-mesas-page.component').then(
            (m) => m.default,
          ),
      },
      {
        path: 'nuevo-pedido',
        title: 'Nuevo Pedido',
        loadComponent: () =>
          import('@cook/pages/nuevo-pedido/nuevo-pedido.component').then(
            (m) => m.default,
          ),
      },
      {
        path: 'perfil',
        title: 'Perfil',
        loadComponent: () =>
          import('@cook/pages/perfil/perfil.component').then(
            (m) => m.default,
          ),
      },
      {
        path: '**',
        title: 'Redirecting ... ',
        redirectTo: '',
        pathMatch: 'full',
      },
    ],
  },
];

export default cookRoutes;

