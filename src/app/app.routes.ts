import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
    },
    {
        path: 'services',
        loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent)
    },
    {
        path: 'payment',
        loadComponent: () => import('./features/payment/payment.component').then(m => m.PaymentComponent)
    },
    {
        path: '**',
        redirectTo: ''
    },
];
