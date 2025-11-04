import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ListService {
  private baseUrl = 'https://beta.cloudpos.pk/api/v1/Lists';
    private apiKey = 'wcw8s4c0s400kgssc8c4ko4o48kgcsk84o8ccwsg';

  constructor(private http: HttpClient) {}

    private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
        'api-key': this.apiKey// <-- add API key here
    });
  }


   getAllItems(): Observable<any> {
    return this.http.get(`${this.baseUrl}`, { headers: this.getHeaders() });
  }

  addItem(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/insert`, data, { headers: this.getHeaders() });
  }

  updateItem(id: number, data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/update/${id}`, data, { headers: this.getHeaders() });
  }

  deleteItem(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${id}`, { headers: this.getHeaders() });
  }
}
