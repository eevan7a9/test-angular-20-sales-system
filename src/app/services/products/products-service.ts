import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { Product } from '../../shared/types/Product';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private productsSub = new BehaviorSubject<Product[]>([]);
  public products$: Observable<Product[]>;

  constructor(private http: HttpClient) {
    this.products$ = this.productsSub.asObservable();
  }

  public get products(): Product[] {
    return this.productsSub.value;
  }

  public set products(products: Product[]) {
    this.productsSub.next(products);
  }

  public fetchProducts(): Observable<Product[]> {
    return this.http
      .get<Product[]>('/api/products.json')
      .pipe(tap((res) => (this.products = res)));
  }

  public fetchProduct(id: number): Observable<Product | undefined> {
    return this.http
      .get<Product[]>('/api/products.json')
      .pipe(map((products) => products.find((prod) => prod.id === id)));
  }
}
