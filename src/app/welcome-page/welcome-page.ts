/**
 * WelcomePage Component
 *
 * Displays the welcome page of the myFlix Angular app.
 * Provides buttons to open the user registration and login dialogs.
 *
 * Author: Saguna Nathani
 * Version: 1.0.0
 */

import { Component } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { UserRegistrationForm } from '../user-registration-form/user-registration-form';
import { UserLoginForm } from '../user-login-form/user-login-form';

/**
 * Component class for the welcome page.
 */
@Component({
  selector: 'app-welcome-page',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './welcome-page.html',
  styleUrls: ['./welcome-page.scss']
})
export class WelcomePage {
  /**
   * Creates an instance of WelcomePage.
   * @param dialog Material Dialog service for opening registration and login dialogs
   */
  constructor(public dialog: MatDialog) {}

  /**
   * Opens the user registration dialog.
   */
  openUserRegistrationDialog(): void {
    this.dialog.open(UserRegistrationForm, {
      width: '280px'
    });
  }

  /**
   * Opens the user login dialog.
   */
  openUserLoginDialog(): void {
    this.dialog.open(UserLoginForm, {
      width: '280px'
    });
  }
}
