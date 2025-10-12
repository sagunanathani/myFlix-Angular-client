/**
 * UserLoginForm Component
 *
 * Handles user login functionality via a dialog form.
 * Provides input fields for username and password, manages login submission,
 * authentication, and redirects the user upon successful login.
 *
 * @remarks
 * Version: 1.0.0
 * Author: Saguna Nathani
 * Part of myFlix Angular Client project.
 */

import { Component, Input } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FetchApiDataService } from '../fetch-api-data.service';
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

/**
 * Component for handling user login.
 * Includes form submission, token storage, and navigation to the movie list.
 */
@Component({
  selector: 'app-user-login-form',
  imports: [MatInputModule, MatButtonModule, MatCardModule, FormsModule],
  templateUrl: './user-login-form.html',
  styleUrls: ['./user-login-form.scss']
})
export class UserLoginForm {
  /** Stores the user input for login credentials */
  @Input() userData = { username: '', password: '' };

  /**
   * Creates an instance of UserLoginForm.
   * @param fetchApiData - Service used to make API calls to the backend
   * @param dialogRef - Reference to the open login dialog
   * @param router - Angular router used for page navigation
   * @param snackBar - Material snackbar service for notifications
   */
  constructor(
    public fetchApiData: FetchApiDataService,
    public dialogRef: MatDialogRef<UserLoginForm>,
    private router: Router,
    public snackBar: MatSnackBar
  ) {}

  /**
   * Submits the user login request.
   *
   * - Sends the login credentials to the backend.
   * - Stores the returned token and user data in `localStorage`.
   * - Closes the dialog and navigates to the movies page upon success.
   * - Displays an error message if login fails.
   */
  loginUser(): void {
    this.fetchApiData.userLogin(this.userData).subscribe({
      next: (result) => {
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        this.dialogRef.close();
        this.snackBar.open('Login successful!', 'OK', { duration: 2000 });
        this.router.navigate(['movies']);
      },
      error: (err) => {
        console.error('Login error:', err);
        this.snackBar.open('Invalid username or password', 'OK', { duration: 2000 });
      }
    });
  }
}
