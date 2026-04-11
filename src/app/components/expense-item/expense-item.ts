import { Component, input, output } from '@angular/core';
import { Expense } from '../../models/expense';

@Component({
  selector: 'app-expense-item',
  imports: [],
  templateUrl: './expense-item.html',
  styleUrl: './expense-item.css',
})
export class ExpenseItem {
  expense = input.required<Expense>();

  deleteExpense = output<string>();

  editExpense = output<string>();

  //colors
  getCategoryColor() {
    if (this.expense().category === 'Work') return 'primary';
    if (this.expense().category === 'Personal') return 'secondary';
    if (this.expense().category === 'Grocery') return 'success';
    if (this.expense().category === 'Utilities') return 'warning';
    if (this.expense().category === 'Shopping') return 'info';
    if (this.expense().category === 'Travel') return 'dark';
    if (this.expense().category === 'Food') return 'danger';
    return 'secondary';
  }

  isHighestExpense() {
    return this.expense().amount > 1000;
  }

  onDelete() {
    this.deleteExpense.emit(this.expense().id);
  }

  onEdit() {
    this.editExpense.emit(this.expense().id);
  }
}
