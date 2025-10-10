import { Component, OnInit, Optional, Inject } from '@angular/core';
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
  movies: any[] = [];
  favoriteMovies: string[] = [];
  username = '';

  constructor(
    public fetchApiData: FetchApiDataService,
    public dialog: MatDialog,
    @Optional() public dialogRef: MatDialogRef<MovieCard>,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.username = user.Username;
    this.getMovies();
    this.getFavoriteMovies();
  }

  getMovies(): void {
    this.fetchApiData.getAllMovies().subscribe({
      next: (resp) => {
        this.movies = resp;
        console.log('Movies fetched:', this.movies);
      },
      error: (err) => console.error('Failed to load movies', err)
    });
  }

  getFavoriteMovies(): void {
    if (!this.username) return;
    this.fetchApiData.getFavoriteMovies(this.username).subscribe({
      next: (resp) => {
        this.favoriteMovies = resp;
      },
      error: (err) => console.error('Failed to get favorites', err)
    });
  }

  isFavorite(movieId: string): boolean {
    return this.favoriteMovies.includes(movieId);
  }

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

  openDetailsDialog(movie: any): void {
    this.dialog.open(MovieDetailsDialog, {
      width: '450px',
      data: movie
    });
  }

  closeDialog(): void {
    if (this.dialogRef) this.dialogRef.close();
    this.router.navigate(['/welcome']);
  }
}
