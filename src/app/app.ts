// src/app/app.ts
import { Component, signal, OnInit } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FetchApiDataService } from './fetch-api-data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  protected readonly title = signal('myflix-angular-client');

  // Movies signal
  movies = signal<any[]>([]);
  loading = signal(true);   // Loading indicator
  error = signal('');       // Error message

  constructor(private fetchApiData: FetchApiDataService) {}

  ngOnInit(): void {
    console.log('App initialized');
    this.getAllMovies();
  }

  getAllMovies(): void {
    console.log('Fetching movies from API...');
    this.loading.set(true);
    this.error.set('');

    this.fetchApiData.getAllMovies().subscribe({
      next: (movies) => {
        console.log('Movies received:', movies.length);
        this.movies.set(movies);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching movies:', err);
        this.error.set(err.message || 'Failed to fetch movies');
        this.loading.set(false);
      }
    });
  }
}
