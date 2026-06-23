import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Header } from './pages/header/header';
import { Dashboard } from './pages/dashboard/dashboard';
import { EmplyoeeForm } from './pages/emplyoee-form/emplyoee-form';
import { EmplyoeeList } from './pages/emplyoee-list/emplyoee-list';
import { Designation } from './pages/designation/designation';
import { Department } from './pages/department/department';

export const routes: Routes = [


    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        component: Header,
        children: [
            {
                path: 'dashboard',
                component: Dashboard
            },
            {
                path: 'new-emplyoee',
                component: EmplyoeeForm
            },
            {
                path: 'emplyoee-list',
                component: EmplyoeeList
            }, {
                path: 'designation',
                component: Designation
            }, {
                path: 'department',
                component: Department
            },

        ]
    }
];
