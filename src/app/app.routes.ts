import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { LanguagesComponent } from './components/languages/languages';
import { SessionsComponent } from './components/sessions/sessions';
import { VocabularyComponent } from './components/vocabulary/vocabulary';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'languages', component: LanguagesComponent },
  { path: 'sessions', component: SessionsComponent },
  { path: 'vocabulary', component: VocabularyComponent }
];
