import { Component, inject, model, OnInit, signal } from '@angular/core';
import { MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Sale } from '../../../shared/types/Sale';
import { Invoice } from '../../../shared/types/Invoice';
import { InvoicesService } from '../../../services/invoices/invoices-service';
import { Customer } from '../../../shared/types/Customer';
import { CustomersService } from '../../../services/customers/customers-service';
import { tap, filter, switchMap } from 'rxjs';
import { Product } from '../../../shared/types/Product';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dialog-sales-details',
  imports: [MatDialogModule, CurrencyPipe, CommonModule],
  templateUrl: './dialog-sales-details.html',
  styleUrl: './dialog-sales-details.css',
})
export class DialogSalesDetails implements OnInit {
  private data = inject<{ sale: Sale }>(MAT_DIALOG_DATA);
  private invoicesService = inject(InvoicesService);
  private customersService = inject(CustomersService);

  public sale = model(this.data.sale);
  public invoice = signal<Invoice | undefined>(undefined);
  public customer = signal<Customer | undefined>(undefined);
  public product = signal<Product | undefined>(undefined);

  ngOnInit(): void {
    const invoiceId = this.sale().invoice;
    this.invoicesService
      .fetchInvoice(invoiceId)
      .pipe(
        tap((invoiceRes) => this.invoice.set(invoiceRes)),
        filter((invoiceRes): invoiceRes is Invoice => !!invoiceRes?.customerId),
        switchMap((invoiceRes) =>
          this.customersService
            .fetchCustomer(invoiceRes.customerId)
            .pipe(tap((customerRes) => this.customer.set(customerRes)))
        )
      )
      .subscribe();
  }
}
