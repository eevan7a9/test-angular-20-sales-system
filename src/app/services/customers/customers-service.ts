import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Customer } from '../../shared/types/Customer';

@Injectable({
  providedIn: 'root',
})
export class CustomersService {
  constructor(private http: HttpClient) {}

  public fetchCustomer(id: number): Observable<Customer | undefined> {
    return this.http
      .get<Customer[]>('/api/customers.json')
      .pipe(map((res) => res.find((customer) => customer.id === id)));
  }
}
