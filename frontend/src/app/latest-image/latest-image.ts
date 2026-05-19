import { Component, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { API_BASE } from '../api';

interface LatestResponse {
  url: string;
}

@Component({
  selector: 'app-latest-image',
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './latest-image.html',
  host: { class: 'd-block' },
})
export class LatestImage {
  private readonly http = inject(HttpClient);

  loading = signal(false);
  url = signal<string | null>(null);
  error = signal<string | null>(null);

  readonly fullUrl = computed(() => {
    const u = this.url();

    return u ? `${API_BASE}${u}` : null;
  });

  load(): void {
    this.loading.set(true);
    this.url.set(null);
    this.error.set(null);

    this.http.get<LatestResponse>(`${API_BASE}/api/latest`).subscribe({
      next: (res) => {
        this.url.set(res.url);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.error ?? 'Request failed');
        this.loading.set(false);
      },
    });
  }
}
