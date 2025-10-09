import { Component, Input } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FetchApiDataService } from '../fetch-api-data.service';
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-login-form',
  imports: [MatInputModule, MatButtonModule, MatCardModule, FormsModule],
  templateUrl: './user-login-form.html',
  styleUrl: './user-login-form.scss'
})

export class UserLoginForm {
  @Input() userData = { username: '', password: '' };

  constructor(
    public fetchApiData: FetchApiDataService,
    public dialogRef: MatDialogRef<UserLoginForm>,
    private router: Router,
    public snackBar: MatSnackBar
  ) {}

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
