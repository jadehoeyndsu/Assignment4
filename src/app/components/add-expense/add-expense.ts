import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseCategory } from '../../models/expense';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css',
})
export class AddExpense {
  expenseService = inject(ExpenseService);
  router = inject(Router);

  title = '';
  amount = 0;
  category: ExpenseCategory = 'Personal';

  getCategories() {
    return this.expenseService.categories();
  }

  onClick() {
    if (this.title === '' || this.amount <= 0) return;
    this.expenseService.addExpense({
      title: this.title,
      amount: this.amount,
      category: this.category,
    });
    this.title = '';
    this.amount = 0;
    this.category = 'Personal';
  }
}
