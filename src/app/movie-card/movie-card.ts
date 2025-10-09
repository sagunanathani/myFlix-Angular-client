/**
 * MovieCard Component
 *
 * Displays a list of movies in card format.
 * Handles fetching movies from the API and closing the dialog.
 *
 * Author: Saguna Nathani
 * Version: 1.0.0
 */

import { Component, OnInit, Optional } from '@angular/core';
import { FetchApiDataService } from '../fetch-api-data.service';
import { MatDialogRef } from '@angular/material/dialog';
import { CommonModule, NgFor } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

/**
 * Component class for displaying movie cards.
 */
@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    NgFor
  ],
  templateUrl: './movie-card.html',
  styleUrls: ['./movie-card.scss']
})
export class MovieCard implements OnInit {
  /** Array storing all movies fetched from the API */
  movies: any[] = [];

  /**
   * Creates an instance of MovieCard.
   * @param fetchApiData Service to interact with the API
   * @param dialogRef Optional reference to the dialog containing this component
   * @param router Angular Router for navigation
   */
  constructor(
    public fetchApiData: FetchApiDataService,
    @Optional() public dialogRef: MatDialogRef<MovieCard>,
    private router: Router
  ) {}

  /**
   * Angular lifecycle hook: called on component initialization.
   * Fetches the list of movies from the API.
   */
  ngOnInit(): void {
    this.getMovies();
  }

  /**
   * Fetches all movies from the API and updates the movies array.
   * Logs the fetched movies to the console.
   */
  getMovies(): void {
    this.fetchApiData.getAllMovies().subscribe({
      next: (resp: any) => {
        this.movies = resp;
        console.log('Movies fetched:', this.movies);
      },
      error: (err) => console.error('Failed to load movies', err)
    });
  }

  /**
   * Closes the movie dialog if it exists, and navigates to the welcome page.
   */
  closeDialog(): void {
    if (this.dialogRef) {
      this.dialogRef.close();
    }
    this.router.navigate(['/welcome']);
  }
}
