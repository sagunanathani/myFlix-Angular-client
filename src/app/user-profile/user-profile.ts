/**
 * UserProfile Component
 *
 * Displays and manages user profile information.
 * Allows users to update their data, delete their account, and view profile details.
 *
 * @remarks
 * Version: 1.0.0
 * Author: Saguna Nathani
 * Part of myFlix Angular Client project.
 */

import { Component, OnInit } from '@angular/core';
import { FetchApiDataService } from '../fetch-api-data.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

/**
 * Component for displaying and managing user profile data.
 * Provides functionality to edit user information or delete the account.
 */
@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './user-profile.html',
  styleUrls: ['./user-profile.scss']
})
export class UserProfile implements OnInit {
  /** Stores user data loaded from localStorage */
  userData: any = {};

  /**
   * Initializes the UserProfile component.
   * @param fetchApiData - Service for making API requests
   * @param router - Angular Router for page navigation
   */
  constructor(private fetchApiData: FetchApiDataService, private router: Router) {}

  /**
   * Angular lifecycle hook.
   * Loads the user data from localStorage when the component initializes.
   * Redirects to the welcome page if no user is logged in.
   */
  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.userData = JSON.parse(storedUser);
    } else {
      alert('No user logged in!');
      this.router.navigate(['/welcome']);
    }
  }

  /**
   * Updates the user information using the API.
   * On success:
   * - Updates the backend user record
   * - Clears localStorage
   * - Redirects the user to the welcome page for re-login
   */
  updateUser(): void {
    if (!this.userData || !this.userData.username) {
      alert('User data not loaded. Cannot update.');
      return;
    }

    this.fetchApiData.editUser(this.userData.username, this.userData).subscribe({
      next: (response) => {
        console.log('User updated:', response);
        alert('Profile updated! Please log in again.');
        localStorage.clear();
        this.router.navigate(['/welcome']);
      },
      error: (err) => {
        console.error('Error updating profile', err);
        alert('Failed to update profile. Please try again.');
      }
    });
  }

  /**
   * Deletes the current user account.
   * Prompts for confirmation before deletion.
   * On success, clears localStorage and redirects to the welcome page.
   */
  deleteUser(): void {
    if (!this.userData || !this.userData.username) return;

    if (confirm('Are you sure you want to delete your account?')) {
      this.fetchApiData.deleteUser(this.userData.username).subscribe({
        next: () => {
          alert('Account deleted.');
          localStorage.clear();
          this.router.navigate(['/welcome']);
        },
        error: (err) => console.error('Error deleting user', err)
      });
    }
  }
}
