import { Component, inject, OnInit, signal } from '@angular/core';
import { SalesTable } from '../../components/sales/sales-table/sales-table';
import { ProductsService } from '../../services/products/products-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Product } from '../../shared/types/Product';
import { Sale } from '../../shared/types/Sale';
import { SalesService } from '../../services/sales/sales-service';

@Component({
  selector: 'app-sales-page',
  imports: [SalesTable],
  templateUrl: './sales-page.html',
  styleUrl: './sales-page.css',
})
export class SalesPage implements OnInit {
  private productsService = inject(ProductsService);
  private salesService = inject(SalesService);
  public products = signal<Product[]>([]);
  public sales = signal<Sale[]>([]);

  constructor() {
    this.productsService.products$
      .pipe(takeUntilDestroyed())
      .subscribe((res) => this.products.set(res));

    this.salesService.sales$.pipe(takeUntilDestroyed()).subscribe((res) => {
      console.log('sales', res);
      this.sales.set(res);
    });
  }

  ngOnInit(): void {
    if (!this.productsService.products.length) {
      this.productsService.fetchProducts().subscribe();
    }
    if (!this.salesService.sales.length) {
      this.salesService.fetchSales().subscribe();
    }
  }
}
