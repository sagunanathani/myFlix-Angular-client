/**
 * UserLoginForm Component
 *
 * Handles user login via a dialog form.
 * Provides input fields for username and password, and manages login submission.
 *
 * Author: Saguna Nathani
 * Version: 1.0.0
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
 * Component class for the user login form.
 */
@Component({
  selector: 'app-user-login-form',
  imports: [MatInputModule, MatButtonModule, MatCardModule, FormsModule],
  templateUrl: './user-login-form.html',
  styleUrls: ['./user-login-form.scss']
})
export class UserLoginForm {
  /** Object storing the user input data for login */
  @Input() userData = { username: '', password: '' };

  /**
   * Creates an instance of UserLoginForm.
   * @param fetchApiData Service to interact with the myFlix API
   * @param dialogRef Reference to the login dialog
   * @param router Angular Router for navigation
   * @param snackBar Material snack bar for notifications
   */
  constructor(
    public fetchApiData: FetchApiDataService,
    public dialogRef: MatDialogRef<UserLoginForm>,
    private router: Router,
    public snackBar: MatSnackBar
  ) {}

  /**
   * Submits the login form.
   * On success, saves the token and user info in localStorage, closes the dialog,
   * shows a snackbar notification, and navigates to the movies page.
   * On error, shows an error snackbar.
   */
  loginUser(): void {
    this.fetchApiData.userLogin(this.userData).subscribe({
      next: (result) => {
        localStorage.setItem('user', JSON.stringify(result.user));
        localStorage.setItem('token', result.token);
        this.dialogRef.close(); // Close dialog on success
        this.snackBar.open('Login successful!', 'OK', { duration: 2000 });
        this.router.navigate(['movies']); // go to movie page
      },
      error: (err) => {
        console.error('Login error:', err);
        this.snackBar.open('Invalid username or password', 'OK', { duration: 2000 });
      }
    });
  }
}
