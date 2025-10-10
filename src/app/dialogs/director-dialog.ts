import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogContent } from '@angular/material/dialog';

@Component({
  selector: 'app-director-dialog',
  standalone: true,
  template: `
    <h2 mat-dialog-title>{{ data.Name }}</h2>
    <mat-dialog-content>
      <p><strong>Birth Year:</strong> {{ data.BirthYear }}</p>
    </mat-dialog-content>
  `,
  imports: [MatDialogContent]
})
export class DirectorDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
