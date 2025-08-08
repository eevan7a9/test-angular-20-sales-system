import { Routes } from '@angular/router';
import { SalesPage } from './pages/sales-page/sales-page';

export const routes: Routes = [
  {
    path: '',
    component: SalesPage,
  },
  {
    path: 'daily-sales',
    loadComponent: () =>
      import('./pages/daily-sales-page/daily-sales-page').then(
        (c) => c.DailySalesPage
      ),
  },
  {
    path: 'monthly-sales',
    loadComponent: () =>
      import('./pages/monthly-sales-page/monthly-sales-page').then(
        (c) => c.MonthlySalesPage
      ),
  },
  {
    path: 'purchases',
    loadComponent: () =>
      import('./pages/purchases-page/purchases-page').then(
        (c) => c.PurchasesPage
      ),
  },
];
