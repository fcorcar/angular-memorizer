import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./core/layout/main-layout/main-layout.component'),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/memorizer/pages/study-page/study-page.component'),
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
