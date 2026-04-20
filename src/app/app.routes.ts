import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { User } from './pages/user/user';
import { InwardEntry } from './pages/inward-entry/inward-entry';
import { AccountEntry } from './pages/account-entry/account-entry';
import { Dashboard } from './pages/dashboard/dashboard';
import { AuthGuard } from '../auth-guard';

export const routes: Routes = [
    {
        path: '', redirectTo: '/login', pathMatch: 'full'
    },
    {
        path: 'login', component: Login
    },
    {
        path: 'user', component: User, canActivate: [AuthGuard]
    },
    {
        path: 'inward-entry', component: InwardEntry, canActivate: [AuthGuard]
    },
    {
        path: 'account-entry', component: AccountEntry, canActivate: [AuthGuard]
    },
     {
        path: 'dashboard', component: Dashboard, canActivate: [AuthGuard]
    }
];
