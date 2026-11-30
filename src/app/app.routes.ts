import { Routes } from '@angular/router';
import {ListConf} from './pages/list-conf/list-conf';
import {Home} from './pages/home/home';
import {NotFound} from './pages/not-found/not-found';

export const routes: Routes = [{path:"home",component:Home},
  {path:"list",component:ListConf},
  {path:"",redirectTo:"home",pathMatch:"full"},
  {path:"**", component: NotFound},

];
