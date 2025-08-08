import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Invoice } from '../../shared/types/Invoice';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class InvoicesService {
  constructor(private http: HttpClient) {}

  public fetchInvoice(id: number): Observable<Invoice | undefined> {
    return this.http
      .get<Invoice[]>('/api/invoices.json')
      .pipe(map((invoices) => invoices.find((invoice) => invoice.id === id)));
  }
}
