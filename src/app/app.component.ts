import { Component } from '@angular/core';
import { InvoiceUploadComponent } from './components/invoice-upload/invoice-upload.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InvoiceUploadComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
