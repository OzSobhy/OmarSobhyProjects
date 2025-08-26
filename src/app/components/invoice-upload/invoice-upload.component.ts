import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InvoiceDto, InvoiceItemDto, InvoiceService } from '../../services/invoice.service';

@Component({
  selector: 'app-invoice-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invoice-upload.component.html',
  styleUrls: ['./invoice-upload.component.css']
})
export class InvoiceUploadComponent {
  selectedFile: File | null = null;
  invoice: InvoiceDto | null = null;
  loading = false;
  submitted = false;

  constructor(private invoiceService: InvoiceService) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
  }

  upload(fileInput: HTMLInputElement) {
    if (!this.selectedFile) return;

    this.loading = true;
    this.invoiceService.upload(this.selectedFile).subscribe({
      next: data => {
        this.invoice = data;
        this.loading = false;
        this.submitted = false;

        // ✅ Reset file input so user can upload again
        this.selectedFile = null;
        fileInput.value = '';
      },
      error: err => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  addItem() {
    if (this.invoice) {
      this.invoice.items.push({ description: '', quantity: 1, unitPrice: 0, lineTotal: 0 });
    }
  }

  submit() {
    if (!this.invoice) return;

    this.invoiceService.submit(this.invoice).subscribe({
      next: saved => {
        this.invoice = saved;
        this.submitted = true;
      },
      error: err => console.error(err)
    });
  }
}
