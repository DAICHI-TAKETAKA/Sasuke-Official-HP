import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home'; // 💡「.component」を削った正しいパス

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: '**', redirectTo: '' }
];