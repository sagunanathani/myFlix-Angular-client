
import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { UserRegistrationForm } from '../user-registration-form/user-registration-form';
import { UserLoginForm } from '../user-login-form/user-login-form';

@Component({
  selector: 'app-welcome-page',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  templateUrl: './welcome-page.html',
  styleUrls: ['./welcome-page.scss']
})
export class WelcomePage {
  constructor(public dialog: MatDialog, private router: Router) {}

  // Check if user is logged in
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // Navigate to profile page
  goToProfile(): void {
    if (this.isLoggedIn()) {
      this.router.navigate(['/profile']);
    } else {
      alert('Please login first.');
    }
  }

  openUserRegistrationDialog(): void {
    this.dialog.open(UserRegistrationForm, { width: '280px' });
  }

  openUserLoginDialog(): void {
    this.dialog.open(UserLoginForm, { width: '280px' });
  }
}
