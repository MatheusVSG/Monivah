import { Routes } from '@angular/router';

import { CarregamentoComponent } from './pages/carregamento/carregamento.component';
import { LoginComponent } from './pages/login/login.component';

export const routes: Routes = [
    {
        path: '',
        component: CarregamentoComponent
    },
    {
        path: 'login',
        redirectTo: 'login/aluno',
        pathMatch: 'full'
    },
    {
        path: 'login/aluno',
        component: LoginComponent,
        data: { perfil: 'ALUNO' }
    },
    {
        path: 'login/monitor',
        component: LoginComponent,
        data: { perfil: 'MONITOR' }
    }
];