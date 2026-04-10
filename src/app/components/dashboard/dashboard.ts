import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  expenseService = inject(ExpenseService);

  getTotalExpenses() {
    return this.expenseService.totalExpenses();
  }

  getHighestExpense() {
    return this.expenseService.highestExpense();
  }
  getAverageExpense() {
    return this.expenseService.averageExpense();
  }
  getCount() {
    return this.expenseService.transactionCount();
  }

  formatCurrency(amount: number) {
    return '$' + amount.toFixed(2);
  }
}
