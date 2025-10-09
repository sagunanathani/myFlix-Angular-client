/**
 * Main application component for the myFlix Angular client.
 *
 * Handles app initialization, user login/registration dialogs, and fetching movie data.
 * 
 * Author: Saguna Nathani
 * Version: 1.0.0
 */
import { Component, signal, OnInit } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterOutlet } from '@angular/router';

import { FetchApiDataService } from './fetch-api-data.service';
import { UserRegistrationForm } from './user-registration-form/user-registration-form';
import { UserLoginForm } from './user-login-form/user-login-form';
import { MovieCard } from './movie-card/movie-card';

/**
 * Main application component.
 * Responsible for displaying movies, handling user login/registration, and managing dialogs.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [
    HttpClientModule,
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatDialogModule,
    MatSnackBarModule,
    RouterOutlet
  ]
})
export class App implements OnInit {
  /** Application title */
  protected readonly title = signal('myflix-angular-client');

  /** List of movies */
  movies = signal<any[]>([]);

  /** Loading state for API requests */
  loading = signal(true);

  /** Error message if API request fails */
  error = signal('');

  /** Reactive login state */
  isLoggedIn = signal<boolean>(!!localStorage.getItem('token'));

  /**
   * Creates an instance of the App component.
   * @param fetchApiData Service for interacting with myFlix API
   * @param dialog Material dialog service for opening popups
   */
  constructor(
    private fetchApiData: FetchApiDataService,
    public dialog: MatDialog
  ) {}

  /**
   * Angular lifecycle hook: initializes app.
   * Fetches movies if user is already logged in.
   */
  ngOnInit(): void {
    console.log('App initialized');
    if (this.isLoggedIn()) {
      this.getAllMovies();
    }
  }

  /** Opens user registration dialog */
  openUserRegistrationDialog(): void {
    const dialogRef = this.dialog.open(UserRegistrationForm, { width: '280px' });
    dialogRef.afterClosed().subscribe((result) => {
      if (result?.success) {
        // Optional: auto-login or show snackbar
      }
    });
  }

  /** Opens user login dialog */
  openUserLoginDialog(): void {
    const dialogRef = this.dialog.open(UserLoginForm, { width: '280px' });
    dialogRef.afterClosed().subscribe((token) => {
      if (token) {
        localStorage.setItem('token', token);
        this.isLoggedIn.set(true);
        this.getAllMovies();
      }
    });
  }

  /** Opens movie details dialog */
  openMoviesDialog(): void {
    this.dialog.open(MovieCard, {
      width: '80%',
      height: '80%'
    });
  }

  /**
   * Fetches all movies from the API.
   * Updates movies list, loading state, and error message.
   */
  getAllMovies(): void {
    this.loading.set(true);
    this.error.set('');
    this.fetchApiData.getAllMovies().subscribe({
      next: (movies) => {
        this.movies.set(movies);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message || 'Failed to fetch movies');
        this.loading.set(false);
      }
    });
  }
}
