import { Component, inject, OnInit, signal } from '@angular/core';
import { DailySale, Sale } from '../../shared/types/Sale';
import { SalesService } from '../../services/sales/sales-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { DailySalesTable } from '../../components/sales/daily-sales-table/daily-sales-table';

@Component({
  selector: 'app-daily-sales-page',
  imports: [DailySalesTable],
  templateUrl: './daily-sales-page.html',
  styleUrl: './daily-sales-page.css',
})
export class DailySalesPage implements OnInit {
  private salesService = inject(SalesService);
  public dailySales = signal<DailySale[]>([]);

  constructor() {
    this.salesService.sales$
      .pipe(
        takeUntilDestroyed(),
        map((sales) => this.groupByDate(sales))
      )
      .subscribe((grouped) => {
        console.log('daily', grouped);
        this.dailySales.set(grouped);
      });
  }

  ngOnInit(): void {
    if (!this.salesService.sales.length) {
      this.salesService.fetchSales().subscribe();
    }
  }

  private groupByDate(sales: Sale[]): DailySale[] {
    const map = sales.reduce((acc, sale) => {
      const dateKey = (sale.date ?? '').toString().trim(); // normalize
      const price =
        typeof sale.price === 'string' ? parseFloat(sale.price) : +sale.price;
      if (!acc[dateKey]) {
        acc[dateKey] = { date: dateKey, totalPrice: 0, totalSales: 0 };
      }
      acc[dateKey].totalPrice += isFinite(price) ? price : 0;
      acc[dateKey].totalSales += 1;
      return acc;
    }, {} as Record<string, DailySale>);

    // convert to array and sort by date DESC (optional)
    return Object.values(map).sort((a, b) => b.date.localeCompare(a.date));
  }
}
