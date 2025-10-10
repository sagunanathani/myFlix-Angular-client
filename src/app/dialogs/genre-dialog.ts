import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogContent } from '@angular/material/dialog';

@Component({
  selector: 'app-genre-dialog',
  standalone: true,
  template: `
    <h2 mat-dialog-title> {{ data.Name }}</h2>
  <div mat-dialog-content>
  <p><strong>Description:</strong> {{ data.Description }}</p>
</div>
  `,
  imports: [MatDialogContent]
})
export class GenreDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
