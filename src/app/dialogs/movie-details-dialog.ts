import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogActions } from '@angular/material/dialog';

/**
 * Dialog component for displaying full movie details.
 */
@Component({
  selector: 'app-movie-details-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogContent, MatDialogActions],
  template: `
    <h2 mat-dialog-title>{{ data.Title }}</h2>
    <mat-dialog-content>
      <img [src]="data.ImagePath" alt="{{ data.Title }}" width="100%" style="border-radius:8px; margin-bottom:10px;" />
      <p><strong>Description:</strong> {{ data.Description }}</p>
      <p><strong>Director:</strong> {{ data.Director?.Name }}</p>
      <p><strong>Genre:</strong> {{ data.Genre?.Name }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-raised-button color="primary" (click)="closeDialog()">Close</button>
    </mat-dialog-actions>
  `
})
export class MovieDetailsDialog {
  constructor(
    public dialogRef: MatDialogRef<MovieDetailsDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  closeDialog(): void {
    this.dialogRef.close();
  }
}
