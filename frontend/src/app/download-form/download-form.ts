import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { API_BASE, IMAGE_TYPES, ImageType } from '../api';

interface SaveResponse {
  saved: string[];
  failed: { index: number; reason: string }[];
}

@Component({
  selector: 'app-download-form',
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './download-form.html',
  host: { class: 'd-block' },
})
export class DownloadForm {
  private readonly http = inject(HttpClient);
  private readonly snackBar = inject(MatSnackBar);

  readonly types = IMAGE_TYPES;
  type = signal<ImageType>('CAT');
  quantity = signal(1);
  submitting = signal(false);
  result = signal<SaveResponse | null>(null);
  error = signal<string | null>(null);

  submit(): void {
    this.submitting.set(true);
    this.result.set(null);
    this.error.set(null);

    this.http
      .post<SaveResponse>(`${API_BASE}/api/save`, {
        type: this.type(),
        quantity: this.quantity(),
      })
      .subscribe({
        next: (res) => {
          this.result.set(res);
          this.submitting.set(false);

          const message =
            res.failed.length > 0
              ? `Saved ${res.saved.length}, ${res.failed.length} failed`
              : `Saved ${res.saved.length} image${res.saved.length === 1 ? '' : 's'}`;

          this.snackBar.open(message, 'OK', { duration: 3000 });
        },
        error: (err) => {
          const reason = err?.error?.error ?? 'Request failed';

          this.error.set(reason);
          this.submitting.set(false);
          this.snackBar.open(`Error: ${reason}`, 'OK', { duration: 3000 });
        },
      });
  }
}
