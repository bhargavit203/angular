import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CountryService } from '../../services/country';
import { WeatherService } from '../../services/weather';

@Component({
  selector: 'app-country-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './country-details.html',
  styleUrls: ['./country-details.css']
})
export class CountryDetailsComponent implements OnInit {

  country: any;
  weather: any;
  loadingCountry = true;
  loadingWeather = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private countryService: CountryService,
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const countryName = decodeURIComponent(this.route.snapshot.paramMap.get('name') || '');

    // Fetch country by name
    this.countryService.getCountryByName(countryName).subscribe({
      next: (data: any[]) => {
        if (data && data.length > 0) {
          this.country = data[0];
          this.loadingCountry = false;

          // Fetch weather if capital exists
          if (this.country?.capital?.length) {
            const capitalCity = this.country.capital[0];
            const countryCode = this.country.cca2; // optional for disambiguation
            this.weatherService.getWeather(`${capitalCity},${countryCode}`).subscribe({
              next: (weatherData) => {
                this.weather = weatherData;
                this.loadingWeather = false;
                this.cdr.detectChanges(); // ensure UI updates
              },
              error: () => {
                console.log('Weather not available');
                this.loadingWeather = false;
                this.errorMessage = 'Weather data not available';
                this.cdr.detectChanges();
              }
            });
          } else {
            this.loadingWeather = false;
          }

        } else {
          this.loadingCountry = false;
          this.errorMessage = 'Country not found';
        }
      },
      error: () => {
        this.loadingCountry = false;
        this.errorMessage = 'Failed to fetch country';
      }
    });
  }
}