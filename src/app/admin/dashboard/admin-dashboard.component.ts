import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe, NgFor, NgIf } from '@angular/common';
import { ApiService } from '../../core/api.service';

@Component({
  standalone: true,
  selector: 'app-admin-dashboard',
  imports: [CommonModule, FormsModule, NgFor, NgIf, DatePipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  model = { title: '', author: '', description: '', filePath: '' };
  books: any[] = [];
  transactions: any[] = [];
  overdue: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.refresh(); }

  refresh() {
    this.api.allBooks().subscribe((x: any) => this.books = x);
    this.api.transactions().subscribe((x: any) => this.transactions = x);
    this.api.overdue().subscribe((x: any) => this.overdue = x);
  }

  isOverdue(t: any): boolean {
    return t?.status === 'Borrowed'
      && (new Date(t.borrowDate).getTime() + 2 * 24 * 60 * 60 * 1000) < Date.now();
  }

  addBook() {
    this.api.addBook(this.model).subscribe(() => {
      this.model = { title: '', author: '', description: '', filePath: '' };
      this.refresh();
    });
  }
}
