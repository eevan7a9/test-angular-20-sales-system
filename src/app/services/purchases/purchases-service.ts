import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Purchase } from '../../shared/types/Purchases';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PurchasesService {
  private purchasesSub = new BehaviorSubject<Purchase[]>([]);
  public purchases$: Observable<Purchase[]>;

  constructor(private http: HttpClient) {
    this.purchases$ = this.purchasesSub.asObservable();
  }

  public get purchases(): Purchase[] {
    return this.purchasesSub.value;
  }

  public set purchases(purchases: Purchase[]) {
    this.purchasesSub.next(purchases);
  }

  public fetchPurchases(): Observable<Purchase[]> {
    return this.http
      .get<Purchase[]>('/api/purchases.json')
      .pipe(tap((res) => (this.purchases = res)));
  }
}
