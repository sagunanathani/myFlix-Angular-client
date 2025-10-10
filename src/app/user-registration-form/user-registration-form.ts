/**
 * UserRegistrationForm Component
 *
 * Handles user registration via a dialog form.
 * Provides input fields for username, password, email, and birthday, and submits the form to the API.
 *
 * Author: Saguna Nathani
 * Version: 1.0.0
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
 * Component class for the user registration form.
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

  /** Object storing user input data for registration */
  @Input() userData = { username: '', password: '', email: '', birthday: '' };

  /**
   * Creates an instance of UserRegistrationForm.
   * @param fetchApiData Service to interact with the myFlix API
   * @param dialogRef Reference to the registration dialog
   * @param snackBar Material snack bar for notifications
   */
  constructor(
    public fetchApiData: FetchApiDataService,
    public dialogRef: MatDialogRef<UserRegistrationForm>,
    public snackBar: MatSnackBar
  ) { }

  /** Angular lifecycle hook: runs on component initialization */
  ngOnInit(): void {}

  /**
   * Sends the registration form data to the backend API.
   * On success, closes the dialog and shows a success snackbar.
   * On error, displays an error message in a snackbar.
   */
  registerUser(): void {
      // Clear old data
  localStorage.removeItem('token');
  localStorage.removeItem('user');
    this.fetchApiData.userRegistration(this.userData).subscribe({
      next: (result) => {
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
