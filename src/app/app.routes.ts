import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
export const routes: Routes = [
    {
        path:'dashboard',
        loadComponent:()=>import('./layout/dashboard/dashboard').then((m)=>m.Dashboard), 
        // canActivate: [authGuard],
        children: [
        // ... tus rutas hijas del dashboard
        ]
    },
    {
        path:'**',
        redirectTo:'dashboard'
    }
];
