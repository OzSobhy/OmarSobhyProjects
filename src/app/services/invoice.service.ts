import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InvoiceItemDto {
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface InvoiceDto {
  id?: number;
  invoiceNumber: string;
  invoiceDate: string;
  customerName: string;
  totalAmount: number;
  vat: number;
  items: InvoiceItemDto[];
}

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private baseUrl = 'http://localhost:5138/api/invoices'; // adjust if backend port differs

  constructor(private http: HttpClient) {}

  upload(file: File, lang: string = 'eng'): Observable<InvoiceDto> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('lang', lang);
    return this.http.post<InvoiceDto>(`${this.baseUrl}/upload`, formData);
  }

  submit(invoice: InvoiceDto): Observable<InvoiceDto> {
    return this.http.post<InvoiceDto>(`${this.baseUrl}/submit`, invoice);
  }

  getById(id: number): Observable<InvoiceDto> {
    return this.http.get<InvoiceDto>(`${this.baseUrl}/${id}`);
  }
}
