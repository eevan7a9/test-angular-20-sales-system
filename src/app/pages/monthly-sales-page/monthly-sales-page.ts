import { Component, inject, signal } from '@angular/core';
import { MonthlySale, Sale } from '../../shared/types/Sale';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { SalesService } from '../../services/sales/sales-service';
import { MonthlySalesTable } from '../../components/sales/monthly-sales-table/monthly-sales-table';

@Component({
  selector: 'app-monthly-sales-page',
  imports: [MonthlySalesTable],
  templateUrl: './monthly-sales-page.html',
  styleUrl: './monthly-sales-page.css',
})
export class MonthlySalesPage {
  private salesService = inject(SalesService);
  public dailySales = signal<MonthlySale[]>([]);

  constructor() {
    this.salesService.sales$
      .pipe(
        takeUntilDestroyed(),
        map((sales) => this.groupByMonth(sales))
      )
      .subscribe((grouped) => {
        console.log('monthly', grouped);
        this.dailySales.set(grouped);
      });
  }

  ngOnInit(): void {
    if (!this.salesService.sales.length) {
      this.salesService.fetchSales().subscribe();
    }
  }

  private groupByMonth(sales: Sale[]): MonthlySale[] {
    const map = sales.reduce((acc, sale) => {
      const d = new Date(sale.date);
      const year = d.getFullYear();
      const month = d.getMonth() + 1;

      const key = `${year}-${month}`;

      const price =
        typeof sale.price === 'string' ? parseFloat(sale.price) : +sale.price;

      if (!acc[key]) {
        acc[key] = { year, month, totalPrice: 0, totalSales: 0, date: sale.date };
      }

      acc[key].totalPrice += isFinite(price) ? price : 0;
      acc[key].totalSales += 1;

      return acc;
    }, {} as Record<string, MonthlySale>);

    return Object.values(map).sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year;
      return b.month - a.month;
    });
  }
}
