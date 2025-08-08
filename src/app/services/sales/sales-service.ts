import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Sale } from '../../shared/types/Sale';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SalesService {
  private salesSub = new BehaviorSubject<Sale[]>([]);
  public sales$: Observable<Sale[]>;

  constructor(private http: HttpClient) {
    this.sales$ = this.salesSub.asObservable();
  }

  public get sales(): Sale[] {
    return this.salesSub.value;
  }

  public set sales(sales: Sale[]) {
    this.salesSub.next(sales);
  }

  public fetchSales(): Observable<Sale[]> {
    return this.http
      .get<Sale[]>('/api/sales.json')
      .pipe(tap((res) => (this.sales = res)));
  }
}
