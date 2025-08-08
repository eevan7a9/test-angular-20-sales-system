import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, effect, input, ViewChild } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MonthlySale } from '../../../shared/types/Sale';

@Component({
  selector: 'app-monthly-sales-table',
  imports: [
    MatTableModule,
    MatCardModule,
    CurrencyPipe,
    DatePipe,
    MatPaginator,
    MatIconModule,
  ],
  templateUrl: './monthly-sales-table.html',
  styleUrl: './monthly-sales-table.css',
})
export class MonthlySalesTable {
  public displayedColumns = input<string[]>();
  public dataSource = new MatTableDataSource<MonthlySale>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public monthlySales = input<MonthlySale[]>([]);
  public tableTitle = input<string>('Monthly Sales Table');

  constructor() {
    effect(() => {
      this.dataSource.data = this.monthlySales();
      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }
}
