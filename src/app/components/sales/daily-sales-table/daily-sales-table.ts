import { Component, effect, input, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatPaginator } from '@angular/material/paginator';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { DailySale, Sale } from '../../../shared/types/Sale';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-daily-sales-table',
  imports: [
    MatTableModule,
    MatCardModule,
    CurrencyPipe,
    DatePipe,
    MatPaginator,
    MatIconModule,
  ],
  templateUrl: './daily-sales-table.html',
  styleUrl: './daily-sales-table.css',
})
export class DailySalesTable {
  public displayedColumns = input<string[]>();
  public dataSource = new MatTableDataSource<DailySale>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public dailySales = input<DailySale[]>([]);
  public tableTitle = input<string>('Daily Sales Table');

  constructor() {
    effect(() => {
      this.dataSource.data = this.dailySales();
      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }
}
