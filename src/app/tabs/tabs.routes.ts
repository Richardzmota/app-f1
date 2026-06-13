import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'agenda',
        loadComponent: () =>
          import('../pages/agenda/agenda.page').then((m) => m.AgendaPage),
      },
      {
        path: 'classificacao',
        loadComponent: () =>
          import('../pages/classificacao/classificacao.page').then((m) => m.ClassificacaoPage),
      },
      {
        path: 'campeoes',
        loadComponent: () =>
          import('../pages/campeoes/campeoes.page').then((m) => m.CampeoesPage),
      },
      {
        path: 'noticias',
        loadComponent: () =>
          import('../pages/noticias/noticias.page').then((m) => m.NoticiasPage),
      },
      {
        path: 'pistas',
        loadComponent: () =>
          import('../pages/pistas/pistas.page').then((m) => m.PistasPage),
      },
      {
        path: '',
        redirectTo: '/tabs/agenda',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/agenda',
    pathMatch: 'full',
  },
];
