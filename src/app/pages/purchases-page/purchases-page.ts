import { Component, inject, OnInit, signal } from '@angular/core';
import { PurchasesService } from '../../services/purchases/purchases-service';
import { Purchase } from '../../shared/types/Purchases';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PurchasesTable } from '../../components/purchases/purchases-table/purchases-table';

@Component({
  selector: 'app-purchases-page',
  imports: [PurchasesTable],
  templateUrl: './purchases-page.html',
  styleUrl: './purchases-page.css',
})
export class PurchasesPage implements OnInit {
  private purchasesService = inject(PurchasesService);
  public purchases = signal<Purchase[]>([]);

  constructor() {
    this.purchasesService.purchases$
      .pipe(takeUntilDestroyed())
      .subscribe((res) => {
        console.log(res);
        this.purchases.set(res);
      });
  }

  ngOnInit(): void {
    if (!this.purchasesService.purchases.length) {
      this.purchasesService.fetchPurchases().subscribe();
    }
  }
}
