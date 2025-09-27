import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBase;
  constructor(private http: HttpClient) {}

  // Auth
  register(data: any) { return this.http.post(`${this.base}/auth/register`, data); }
  login(data: any)    { return this.http.post(`${this.base}/auth/login`, data); }

  // Books
  availableBooks() { return this.http.get(`${this.base}/books/available`); }
  allBooks()       { return this.http.get(`${this.base}/books`); }
  addBook(data: any) { return this.http.post(`${this.base}/books`, data); }

  // Borrow workflow
  borrow(bookId: number, userId: number) { return this.http.post(`${this.base}/books/borrow`, { bookId, userId }); }
  returnBook(transactionId: number)      { return this.http.post(`${this.base}/books/return`, { transactionId }); }
  userBorrowed(userId: number)           { return this.http.get(`${this.base}/books/borrowed/${userId}`); }

  // Admin
  transactions() { return this.http.get(`${this.base}/transactions`); }
  overdue()      { return this.http.get(`${this.base}/transactions/overdue`); }
}
