/**
 * MovieCard Component
 *
 * Displays a list of all movies retrieved from the API and allows users to:
 * - View details about movies, genres, and directors
 * - Add or remove movies from their list of favorites
 *
  * @remarks
 * Version: 1.0.0
 * Author: Saguna Nathani
 * Part of myFlix Angular Client project.
 */

import { Component, OnInit, Optional } from '@angular/core';
import { FetchApiDataService } from '../fetch-api-data.service';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CommonModule, NgFor } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { GenreDialog } from '../dialogs/genre-dialog';
import { DirectorDialog } from '../dialogs/director-dialog';
import { MovieDetailsDialog } from '../dialogs/movie-details-dialog';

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
  /** List of all movies fetched from the API */
  movies: any[] = [];

  /** List of favorite movie IDs belonging to the current user */
  favoriteMovies: string[] = [];

  /** Username of the currently logged-in user */
  username = '';

  /**
   * Initializes required services and dependencies.
   * @param fetchApiData - Service used to interact with the movie API
   * @param dialog - Angular Material dialog service for opening modal windows
   * @param dialogRef - Reference to the current dialog, if applicable
   * @param router - Angular router for navigation
   */
  constructor(
    public fetchApiData: FetchApiDataService,
    public dialog: MatDialog,
    @Optional() public dialogRef: MatDialogRef<MovieCard>,
    private router: Router
  ) {}

  /**
   * Angular lifecycle hook that runs when the component initializes.
   * Fetches all movies and the user’s favorite movies.
   */
  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.username = user.Username;
    this.getMovies();
    this.getFavoriteMovies();
  }

  /**
   * Retrieves all movies from the backend API.
   * Populates the `movies` array with the response.
   */
  getMovies(): void {
    this.fetchApiData.getAllMovies().subscribe({
      next: (resp) => {
        this.movies = resp;
        console.log('Movies fetched:', this.movies);
      },
      error: (err) => console.error('Failed to load movies', err)
    });
  }

  /**
   * Retrieves the current user's list of favorite movies.
   * Updates the `favoriteMovies` array.
   */
  getFavoriteMovies(): void {
    if (!this.username) return;
    this.fetchApiData.getFavoriteMovies(this.username).subscribe({
      next: (resp) => {
        this.favoriteMovies = resp;
      },
      error: (err) => console.error('Failed to get favorites', err)
    });
  }

  /**
   * Checks whether a movie is included in the user's favorite list.
   * @param movieId - The ID of the movie to check
   * @returns True if the movie is a favorite, otherwise false
   */
  isFavorite(movieId: string): boolean {
    return this.favoriteMovies.includes(movieId);
  }

  /**
   * Adds or removes a movie from the user's list of favorites.
   * @param movie - The movie object to toggle
   */
  toggleFavorite(movie: any): void {
    if (this.isFavorite(movie._id)) {
      this.fetchApiData.deleteFavoriteMovie(this.username, movie._id).subscribe({
        next: () => {
          this.favoriteMovies = this.favoriteMovies.filter(id => id !== movie._id);
          console.log(`Removed from favorites: ${movie.Title}`);
        }
      });
    } else {
      this.fetchApiData.addFavoriteMovie(this.username, movie._id).subscribe({
        next: () => {
          this.favoriteMovies.push(movie._id);
          console.log(`Added to favorites: ${movie.Title}`);
        }
      });
    }
  }

  /**
   * Opens a dialog displaying information about a movie's genre.
   * @param genreName - The name of the genre to fetch
   */
  openGenreDialog(genreName: string): void {
    this.fetchApiData.getGenre(genreName).subscribe({
      next: (genre) => {
        this.dialog.open(GenreDialog, {
          width: '400px',
          data: genre
        });
      },
      error: (err) => console.error('Failed to load genre', err)
    });
  }

  /**
   * Opens a dialog displaying information about a movie's director.
   * @param directorName - The name of the director to fetch
   */
  openDirectorDialog(directorName: string): void {
    this.fetchApiData.getDirector(directorName).subscribe({
      next: (director) => {
        this.dialog.open(DirectorDialog, {
          width: '400px',
          data: director
        });
      },
      error: (err) => console.error('Failed to load director', err)
    });
  }

  /**
   * Opens a dialog showing detailed information about a selected movie.
   * @param movie - The movie object containing details
   */
  openDetailsDialog(movie: any): void {
    this.dialog.open(MovieDetailsDialog, {
      width: '450px',
      data: movie
    });
  }

  /**
   * Closes the dialog if open and navigates back to the welcome page.
   */
  closeDialog(): void {
    if (this.dialogRef) this.dialogRef.close();
    this.router.navigate(['/welcome']);
  }
}
