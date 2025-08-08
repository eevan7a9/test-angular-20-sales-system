import { CurrencyPipe, CommonModule } from '@angular/common';
import { Component, inject, model, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { ProductsService } from '../../../services/products/products-service';
import { CustomersService } from '../../../services/customers/customers-service';
import { Purchase } from '../../../shared/types/Purchases';
import { Product } from '../../../shared/types/Product';
import { Customer } from '../../../shared/types/Customer';

@Component({
  selector: 'app-dialog-purchase-details',
  imports: [MatDialogModule, CurrencyPipe, CommonModule],
  templateUrl: './dialog-purchase-details.html',
  styleUrl: './dialog-purchase-details.css',
})
export class DialogPurchaseDetails implements OnInit {
  private data = inject<{ purchase: Purchase }>(MAT_DIALOG_DATA);
  private customersService = inject(CustomersService);

  public purchase = signal(this.data.purchase);
  public customer = signal<Customer | undefined>(undefined);

  ngOnInit(): void {
    const { customerId } = this.purchase();
    this.customersService.fetchCustomer(customerId).subscribe((customerRes) => {
      this.customer.set(customerRes);
    });
  }
}
