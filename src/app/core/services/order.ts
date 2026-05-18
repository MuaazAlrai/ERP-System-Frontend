import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = 'https://localhost:7024/api/Orders';

  constructor(private http: HttpClient) {}

  // ================= GET ALL =================
  getAll(): Observable<any[]> {

    return this.http.get<any[]>(this.apiUrl);
  }

  // ================= GET BY ID =================
  getById(id:number): Observable<any> {

    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // ================= CREATE =================
  create(order:any): Observable<any> {

    return this.http.post<any>(this.apiUrl, order);
  }

  // ================= UPDATE =================
  update(id:number, order:any): Observable<any> {

    return this.http.put<any>(`${this.apiUrl}/${id}`, order);
  }

  // ================= DELETE =================
  delete(id:number): Observable<any> {

    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}