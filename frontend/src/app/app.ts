import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { DownloadForm } from './download-form/download-form';
import { LatestImage } from './latest-image/latest-image';

@Component({
  selector: 'app-root',
  imports: [MatToolbarModule, DownloadForm, LatestImage],
  templateUrl: './app.html',
  host: { class: 'd-flex flex-column min-vh-100' },
})
export class App {}
