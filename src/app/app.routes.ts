import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'todo',
    loadComponent: () => import('./todo/todo').then((m) => m.Todo),
  },
];