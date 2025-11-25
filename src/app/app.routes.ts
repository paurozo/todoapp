
import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { Labs } from './pages/labs/labs';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent

    },
    {
        path: 'labs',
        component: Labs
    }
];
