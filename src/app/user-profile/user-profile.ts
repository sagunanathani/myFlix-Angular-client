
import { Component, OnInit } from '@angular/core';
import { FetchApiDataService } from '../fetch-api-data.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './user-profile.html',
  styleUrls: ['./user-profile.scss']
})
export class UserProfile implements OnInit {
  userData: any = {}; // ✅ Initialize to an empty object

  constructor(private fetchApiData: FetchApiDataService, private router: Router) {}

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.userData = JSON.parse(storedUser); // Load user from localStorage
    } else {
      alert('No user logged in!');
      this.router.navigate(['/welcome']);
    }
  }

  updateUser(): void {
    if (!this.userData || !this.userData.username) {
      alert('User data not loaded. Cannot update.');
      return;
    }

    this.fetchApiData.editUser(this.userData.username, this.userData).subscribe({
      next: (response) => {
         console.log('User updated:', response);
        //localStorage.setItem('user', JSON.stringify(res));
        alert('Profile updated! Please log in again.');
        localStorage.clear(); // clear token & user info
        this.router.navigate(['/welcome']);
      },
      error: (err) => {
        console.error('Error updating profile', err);
        alert('Failed to update profile. Please try again.');
      }
    });
  }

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
