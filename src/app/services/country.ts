import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private allCountriesUrl = 'https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population,currencies,cca2,latlng';
  private countryByNameUrl = 'https://restcountries.com/v3.1/name/'; // will append country name

  constructor(private http: HttpClient) {}

  // Get all countries
  getAllCountries(): Observable<any[]> {
    return this.http.get<any[]>(this.allCountriesUrl);
  }

  // Get country by exact name
  getCountryByName(name: string): Observable<any[]> {
    const url = `${this.countryByNameUrl}${encodeURIComponent(name)}?fullText=true&fields=name,capital,flags,region,population,currencies,cca2`;
    return this.http.get<any[]>(url);
  }
}