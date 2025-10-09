import { Routes } from '@angular/router';
import { WelcomePage } from './welcome-page/welcome-page';
import { MovieCard } from './movie-card/movie-card';

export const routes: Routes = [
  { path: 'welcome', component: WelcomePage },
  { path: 'movies', component: MovieCard },
  { path: '', redirectTo: 'welcome', pathMatch: 'full' }
];
