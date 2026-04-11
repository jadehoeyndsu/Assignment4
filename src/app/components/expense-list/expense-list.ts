import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseItem } from '../expense-item/expense-item';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [ExpenseItem, RouterLink],
  templateUrl: './expense-list.html',
})
export class ExpenseList {
  expenseService = inject(ExpenseService);
  router = inject(Router);

  getExpenses() {
    return this.expenseService.expenses();
  }

  onDelete(id: string) {
    this.expenseService.deleteExpense(id);
  }

  onEdit(id: string) {
    this.router.navigate(['/edit', id]);
  }
}
