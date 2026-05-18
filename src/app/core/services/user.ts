import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'https://localhost:7024/api/Users';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {

    return this.http.get<any[]>(this.apiUrl);
  }

  delete(id:number): Observable<any> {

    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  updateRole(id:number, role:string): Observable<any> {

    return this.http.put(
      `${this.apiUrl}/role/${id}`,
      JSON.stringify(role),
      {
        headers:{
          'Content-Type':'application/json'
        }
      }
    );
  }
}