import { Routes } from '@angular/router';
import { CountryListComponent } from './components/country-list/country-list';
import { CountryDetailsComponent } from './components/country-details/country-details';

export const routes: Routes = [
  { path: '', component: CountryListComponent },
  { path: 'country/:name', component: CountryDetailsComponent }
];