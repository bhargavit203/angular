import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'ad2727d7a57aea35be280c64158d724c';
  constructor(private http: HttpClient) {}
  getWeather(city: string) {
    // const encodedCity = encodeURIComponent(city);
    return this.http.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${this.apiKey}`
    );
  }
}