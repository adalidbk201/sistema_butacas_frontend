import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'dashboard',
        loadComponent:()=>import('./layout/dashboard/dashboard').then((m)=>m.Dashboard), 
    },
    {
        path:'**',
        redirectTo:'dashboard'
    }
];
