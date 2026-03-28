import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LanguagesComponent } from './components/languages/languages.component';
import { SessionsComponent } from './components/sessions/sessions.component';
import { VocabularyComponent } from './components/vocabulary/vocabulary.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'languages', component: LanguagesComponent },
  { path: 'sessions', component: SessionsComponent },
  { path: 'vocabulary', component: VocabularyComponent }
];
