import { Routes } from '@angular/router';
import { AboutUs } from './about-us/about-us.component';
import { AnimeList } from './anime-list/anime-list';

export const routes: Routes = [
  { path: '', redirectTo: 'anime', pathMatch: 'full' },
  { path: 'about', component: AboutUs },
  { path: 'anime', component: AnimeList }
];
