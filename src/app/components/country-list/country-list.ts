import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CountryService } from '../../services/country';

@Component({
  selector: 'app-country-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './country-list.html',
  styleUrl: './country-list.css'
})
export class CountryListComponent implements OnInit {

  countries: any[] = [];
  filteredCountries: any[] = [];
  searchText = '';
  loading = true;
  hoveredCountry: any = null;
  tooltipX = 0;
  tooltipY = 0;

  constructor(private countryService: CountryService, private router: Router) {}

  ngOnInit(): void {
    this.countryService.getAllCountries().subscribe({
      next: (data) => {
        this.countries = data.filter(c => c.latlng?.length === 2);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  // Convert longitude (-180 to 180) to X percentage on map
  lngToX(lng: number): number {
    return ((lng + 180) / 360) * 100;
  }

  // Convert latitude (90 to -90) to Y percentage on map
  latToY(lat: number): number {
    return ((90 - lat) / 180) * 100;
  }

  showTooltip(country: any, event: MouseEvent): void {
    this.hoveredCountry = country;
    const wrapper = (event.target as HTMLElement).closest('.map-wrapper')!.getBoundingClientRect();
    this.tooltipX = (event.clientX - wrapper.left) + 10;
    this.tooltipY = (event.clientY - wrapper.top) + 10;
  }

  onSearch(): void {
    const q = this.searchText.toLowerCase();
    this.filteredCountries = q
      ? this.countries.filter(c => c.name.common.toLowerCase().includes(q)).slice(0, 8)
      : [];
  }

  navigateTo(country: any): void {
    this.searchText = '';
    this.filteredCountries = [];
    this.router.navigate(['/country', country.name.common]);
  }
}
