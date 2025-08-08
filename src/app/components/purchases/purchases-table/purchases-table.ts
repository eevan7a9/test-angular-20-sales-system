import { Component, effect, inject, input, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { Purchase } from '../../../shared/types/Purchases';
import { MatDialog } from '@angular/material/dialog';
import { DialogPurchaseDetails } from '../dialog-purchase-details/dialog-purchase-details';

@Component({
  selector: 'app-purchases-table',
  imports: [MatTableModule, MatCardModule, CurrencyPipe, MatPaginator],
  templateUrl: './purchases-table.html',
  styleUrl: './purchases-table.css',
})
export class PurchasesTable {
  private readonly dialog = inject(MatDialog);
  public displayedColumns = input<string[]>();
  public dataSource = new MatTableDataSource<Purchase>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public purchases = input<Purchase[]>([]);

  constructor() {
    effect(() => {
      this.dataSource.data = this.purchases();
      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  public openPurchaseDetails(purchase: Purchase) {
    this.dialog.open(DialogPurchaseDetails, {
      data: { purchase },
    });
  }
}
