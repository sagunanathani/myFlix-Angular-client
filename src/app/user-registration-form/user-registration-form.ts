
// You'll use this import to close the dialog on success
import { MatDialogRef } from '@angular/material/dialog';

// This import brings in the API calls we created in 6.2
import { FetchApiDataService } from '../fetch-api-data.service';

// This import is used to display notifications back to the user
import { Component, OnInit, Input } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms'; 
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-user-registration-form',
   standalone: true,
  imports: [
    FormsModule,            // <-- ngModel works
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule
  ],
  templateUrl: './user-registration-form.html',
  styleUrl: './user-registration-form.scss'
})
export class UserRegistrationForm implements OnInit {

  @Input() userData = { username: '', password: '', email: '', birthday: '' };

constructor(
    public fetchApiData: FetchApiDataService,
    public dialogRef: MatDialogRef<UserRegistrationForm>,
    public snackBar: MatSnackBar) { }

ngOnInit(): void {
}

// This is the function responsible for sending the form inputs to the backend
registerUser(): void {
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
