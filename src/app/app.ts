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
import { RouterOutlet, RouterModule } from '@angular/router'; 
import { routes } from './app.routes'; // routes file

import { FetchApiDataService } from './fetch-api-data.service';
import { UserRegistrationForm } from './user-registration-form/user-registration-form';
import { UserLoginForm } from './user-login-form/user-login-form';
import { MovieCard } from './movie-card/movie-card';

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
  protected readonly title = signal('myflix-angular-client');
  movies = signal<any[]>([]);
  loading = signal(true);
  error = signal('');

  // reactive login state
  isLoggedIn = signal<boolean>(!!localStorage.getItem('token'));

  constructor(
    private fetchApiData: FetchApiDataService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    console.log('App initialized');
    if (this.isLoggedIn()) {
      this.getAllMovies(); // fetch movies if already logged in
    }
  }

  // Open dialogs
  openUserRegistrationDialog(): void {
    const dialogRef = this.dialog.open(UserRegistrationForm, { width: '280px' });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.success) {
        // Optionally auto-login or show a snackbar
      }
    });
  }

  openUserLoginDialog(): void {
    const dialogRef = this.dialog.open(UserLoginForm, { width: '280px' });

    dialogRef.afterClosed().subscribe((token) => {
      if (token) {
        localStorage.setItem('token', token);
        this.isLoggedIn.set(true);   // trigger showing movies
        this.getAllMovies();         // fetch movies after login
      }
    });
  }

  openMoviesDialog(): void {
    this.dialog.open(MovieCard, {
      width: '80%',
      height: '80%'
    });
  }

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
