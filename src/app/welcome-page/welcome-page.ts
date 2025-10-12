/**
 * WelcomePage Component
 *
 * Landing page of the myFlix Angular client.
 * Allows users to register, log in, or navigate to their profile.
 * Uses Angular Material dialogs for registration and login forms.
 *
 * @remarks
 * Version: 1.0.0
 * Author: Saguna Nathani
 * Part of myFlix Angular Client project.
 */

import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { UserRegistrationForm } from '../user-registration-form/user-registration-form';
import { UserLoginForm } from '../user-login-form/user-login-form';

/**
 * Component for the welcome page.
 * Displays options for login, registration, and navigation to profile.
 */
@Component({
  selector: 'app-welcome-page',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  templateUrl: './welcome-page.html',
  styleUrls: ['./welcome-page.scss']
})
export class WelcomePage {

  /**
   * Creates an instance of WelcomePage.
   * @param dialog - Material dialog service used to open registration/login forms
   * @param router - Angular Router for navigation
   */
  constructor(public dialog: MatDialog, private router: Router) {}

  /**
   * Checks if the user is currently logged in.
   * @returns True if a valid token exists in localStorage.
   */
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  /**
   * Navigates to the user profile page if logged in.
   * Displays an alert if the user is not authenticated.
   */
  goToProfile(): void {
    if (this.isLoggedIn()) {
      this.router.navigate(['/profile']);
    } else {
      alert('Please login first.');
    }
  }

  /**
   * Opens the user registration dialog.
   */
  openUserRegistrationDialog(): void {
    this.dialog.open(UserRegistrationForm, { width: '280px' });
  }

  /**
   * Opens the user login dialog.
   */
  openUserLoginDialog(): void {
    this.dialog.open(UserLoginForm, { width: '280px' });
  }
}
