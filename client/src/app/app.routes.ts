import { Routes } from '@angular/router';
import { HomePage } from './home/home';

export const routes: Routes = [
  { path: '', component: HomePage, data: { lang: 'en' } },
  { path: 'es', component: HomePage, data: { lang: 'es' } },
  { path: '**', redirectTo: '' },
];
