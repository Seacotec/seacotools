import { ResolveFn, Routes } from '@angular/router';
import { CATALOG } from './docs/catalog';

const pageTitle: ResolveFn<string> = (route) => {
  const entry = CATALOG.find((item) => item.path === `/${route.url.join('/')}`);
  return entry ? `${entry.title} | SEACOTOOLS` : 'SEACOTOOLS';
};

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'SEACOTOOLS',
    loadComponent: () => import('./pages/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'getting-started',
    title: 'Getting started | SEACOTOOLS',
    loadComponent: () => import('./pages/getting-started.component').then((m) => m.GettingStartedComponent),
  },
  {
    path: 'colours',
    title: 'Colours and dark mode | SEACOTOOLS',
    loadComponent: () => import('./pages/colours.component').then((m) => m.ColoursComponent),
  },
  {
    path: 'icons',
    title: 'Icons | SEACOTOOLS',
    loadComponent: () => import('./pages/icons.component').then((m) => m.IconsComponent),
  },
  {
    path: 'screens/:slug',
    title: pageTitle,
    loadComponent: () => import('./pages/screen.component').then((m) => m.ScreenComponent),
  },
  {
    path: 'components/:slug',
    title: pageTitle,
    loadComponent: () => import('./docs/doc-page.component').then((m) => m.DocPageComponent),
  },
  {
    path: 'guides/:slug',
    title: pageTitle,
    loadComponent: () => import('./docs/doc-page.component').then((m) => m.DocPageComponent),
  },
  { path: '**', redirectTo: '' },
];
