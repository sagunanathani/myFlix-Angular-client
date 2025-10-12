/**
 * UserRegistrationForm Component
 *
 * Handles new user registration via a dialog form.
 * Allows users to input a username, password, email, and birthday,
 * then submits the data to the backend API for account creation.
 *
 * @remarks
 * Version: 1.0.0
 * Author: Saguna Nathani
 * Part of myFlix Angular Client project.
 */

import { Component, OnInit, Input } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FetchApiDataService } from '../fetch-api-data.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms'; 
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';

/**
 * Component class for user registration.
 * Includes input validation, dialog interaction, and API integration.
 */
@Component({
  selector: 'app-user-registration-form',
  standalone: true,
  imports: [
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule
  ],
  templateUrl: './user-registration-form.html',
  styleUrls: ['./user-registration-form.scss']
})
export class UserRegistrationForm implements OnInit {

  /** Object holding the user's registration data */
  @Input() userData = { username: '', password: '', email: '', birthday: '' };

  /**
   * Creates an instance of UserRegistrationForm.
   * @param fetchApiData - Service for API communication
   * @param dialogRef - Reference to the registration dialog
   * @param snackBar - Angular Material snackbar for displaying notifications
   */
  constructor(
    public fetchApiData: FetchApiDataService,
    public dialogRef: MatDialogRef<UserRegistrationForm>,
    public snackBar: MatSnackBar
  ) {}

  /** Lifecycle hook: called once when component initializes */
  ngOnInit(): void {}

  /**
   * Submits user registration data to the backend API.
   * On success:
   * - Closes the dialog window
   * - Displays a success message
   *
   * On error:
   * - Displays the detailed error message from the API, if available
   * - Shows a general error snackbar otherwise
   */
  registerUser(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    this.fetchApiData.userRegistration(this.userData).subscribe({
      next: () => {
        this.dialogRef.close();
        this.snackBar.open('User registered successfully!', 'OK', { duration: 2000 });
      },
      error: (err) => {
        console.error('Registration error details:', err.error);
        const message =
          err.error?.errors?.[0]?.msg ||
          err.error?.message ||
          'Registration failed';
        this.snackBar.open(message, 'OK', { duration: 4000 });
      }
    });
  }
}
