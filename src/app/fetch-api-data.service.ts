// src/app/fetch-api-data.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

// my hosted API URL backend
const apiUrl = 'https://myflix-movie-api-2r07.onrender.com/';

@Injectable({
  providedIn: 'root'
})
export class FetchApiDataService {

  constructor(private http: HttpClient) {}

  // Helper: Get auth headers
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    console.log('Retrieving token from localStorage:', token);
    if (!token) throw new Error('No token found. Please login first.');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // Handle API errors
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('API error:', error);
    return throwError(() => new Error(
      error.error?.message || 'Something bad happened; please try again later.'
    ));
  }

  // 1️⃣ User Registration
  userRegistration(userDetails: { username: string; password: string; email: string }): Observable<any> {
    console.log('Registering userDetails:', userDetails);
    console.log('Registering user:', userDetails.username);
    return this.http.post(apiUrl + 'users', userDetails)
      .pipe(catchError(this.handleError));
  }

  // 2️⃣ User Login
  userLogin(credentials: { username: string; password: string }): Observable<any> {
    console.log('Logging in credentials:', credentials);
    console.log('Logging in user:', credentials.username);
    return this.http.post(apiUrl + 'login', credentials)
      .pipe(
        map((res: any) => {
          console.log('Login response:', res);
          if (res.token) {
            console.log('Login successful, saving token.');
            localStorage.setItem('token', res.token);
            localStorage.setItem('user', JSON.stringify(res.user));
          } else {
            console.warn('Login response does not contain a token.');
          }
          return res;
        }),
        catchError(this.handleError)
      );
  }

  // 3️⃣ Get all movies
  getAllMovies(): Observable<any[]> {
    console.log('Fetching all movies...');
    return this.http.get<any[]>(apiUrl + 'movies', { headers: this.getAuthHeaders() })
      .pipe(
        map(movies => {
          console.log('Movies fetched:', movies.length);
          return movies;
        }),
        catchError(this.handleError)
      );
  }

  // 4️⃣ Get movie by title
  getOneMovie(title: string): Observable<any> {
    console.log('Fetching movie:', title);
    return this.http.get<any>(apiUrl + `movies/${title}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // 5️⃣ Get director by name
  getDirector(name: string): Observable<any> {
    console.log('Fetching director:', name);
    return this.http.get<any>(apiUrl + `directors/${name}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // 6️⃣ Get genre by name
  getGenre(name: string): Observable<any> {
    console.log('Fetching genre:', name);
    return this.http.get<any>(apiUrl + `genres/${name}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // 7️⃣ Get user info
  getUser(username: string): Observable<any> {
    console.log('Fetching user info for:', username);
    return this.http.get<any>(apiUrl + `users/${username}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // 8️⃣ Get favorite movies for a user
  getFavoriteMovies(username: string): Observable<any[]> {
    console.log('Fetching favorite movies for:', username);
    return this.http.get<any[]>(apiUrl + `users/${username}/movies`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // 9️⃣ Add movie to favorites
  addFavoriteMovie(username: string, movieId: string): Observable<any> {
    console.log(`Adding movie ${movieId} to favorites for user ${username}`);
    return this.http.post(apiUrl + `users/${username}/movies/${movieId}`, {}, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // 🔟 Edit user
  editUser(username: string, updatedData: any): Observable<any> {
    console.log('Editing user:', username, updatedData);
    return this.http.put(apiUrl + `users/${username}`, updatedData, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // 11️⃣ Delete user
  deleteUser(username: string): Observable<any> {
    console.log('Deleting user:', username);
    return this.http.delete(apiUrl + `users/${username}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // 12️⃣ Delete movie from favorites
  deleteFavoriteMovie(username: string, movieId: string): Observable<any> {
    console.log(`Deleting movie ${movieId} from favorites for user ${username}`);
    return this.http.delete(apiUrl + `users/${username}/movies/${movieId}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }
}
