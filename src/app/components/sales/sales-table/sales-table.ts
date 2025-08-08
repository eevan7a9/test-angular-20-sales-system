import {
  AfterViewInit,
  Component,
  effect,
  inject,
  input,
  ViewChild,
} from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatPaginator } from '@angular/material/paginator';
import { Sale } from '../../../shared/types/Sale';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DialogSalesDetails } from '../dialog-sales-details/dialog-sales-details';

@Component({
  selector: 'app-sales-table',
  imports: [
    MatTableModule,
    MatCardModule,
    CurrencyPipe,
    DatePipe,
    MatPaginator,
    MatIconModule,
    MatDialogModule,
  ],
  templateUrl: './sales-table.html',
  styleUrl: './sales-table.css',
})
export class SalesTable implements AfterViewInit {
  private readonly dialog = inject(MatDialog);

  public displayedColumns = input<string[]>();

  public dataSource = new MatTableDataSource<Sale>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public sales = input<Sale[]>([]);
  public tableTitle = input<string>('Sales Table');

  constructor() {
    effect(() => {
      this.dataSource.data = this.sales();
      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  public openSalesDetails(sale: Sale) {
    this.dialog.open(DialogSalesDetails, {
      data: { sale },
    });
  }
}
