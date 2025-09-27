import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, NgFor, NgIf } from '@angular/common';
import { ApiService } from '../../core/api.service';

@Component({
  standalone: true,
  selector: 'app-user-dashboard',
  imports: [CommonModule, NgFor, NgIf, DatePipe],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {
  available: any[] = [];
  borrowed: any[] = [];
  userId = Number(localStorage.getItem('userId'));
  message = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.refresh(); }

  refresh() {
    this.api.availableBooks().subscribe((res: any) => this.available = res);
    this.api.userBorrowed(this.userId).subscribe((res: any) => this.borrowed = res);
  }

  borrow(bookId: number) {
    this.api.borrow(bookId, this.userId).subscribe({
      next: () => { this.message = 'Borrowed successfully'; this.refresh(); },
      error: (err: any) => this.message = err?.error || 'Error'
    });
  }

  return(trxId: number) {
    this.api.returnBook(trxId).subscribe({
      next: () => { this.message = 'Returned successfully'; this.refresh(); },
      error: (err: any) => this.message = err?.error || 'Error'
    });
  }
}
