import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { porduct } from '../type';

@Injectable({
  providedIn: 'root',
})
export class ServerProduct {
  constructor(private http: HttpClient) {}
  url = 'http://localhost:3000/products';
  getProducts ():Observable<porduct[]> {
    return this.http.get<porduct[]>(this.url);
  }
}
