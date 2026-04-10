import { Injectable, signal, computed } from '@angular/core';
import { Expense, ExpenseCategory } from '../models/expense';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  expenses = signal<Expense[]>([]);

  categories = signal<ExpenseCategory[]>([
    'Work',
    'Personal',
    'Grocery',
    'Utilities',
    'Shopping',
    'Travel',
    'Food',
  ]);

  //omit makes method accept everything except id , form only gives title amount and category
  //service generates the id for the expense
  addExpense(expense: Omit<Expense, 'id'>): void {
    const newExpense: Expense = {
      id: Date.now().toString(),
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
    };

    const currentExpenses = this.expenses();
    this.expenses.set([...currentExpenses, newExpense]);
  }

  deleteExpense(id: string): void {
    const filteredExpenses = this.expenses().filter((expense) => expense.id !== id);
    this.expenses.set(filteredExpenses);
  }

  editExpense(id: string, updated: Omit<Expense, 'id'>): void {
    const updatedExpenses = this.expenses().map((expense) => {
      if (expense.id === id) {
        return {
          id,
          title: updated.title,
          amount: updated.amount,
          category: updated.category,
        };
      } else {
        return expense;
      }
    });
    this.expenses.set(updatedExpenses);
  }
  getExpenseById(id: string): Expense | undefined {
    for (let expense of this.expenses()) {
      if (expense.id === id) {
        return expense;
      }
    }
    return undefined;
  }

  totalExpenses = computed(() => {
    let total = 0;
    for (const expense of this.expenses()) {
      total += expense.amount;
    }
    return total;
  });

  highestExpense = computed(() => {
    let highest = 0;
    for (let expense of this.expenses()) {
      if (expense.amount > highest) {
        highest = expense.amount;
      }
    }
    return highest;
  });

  averageExpense = computed(() => {
    if (this.expenses().length === 0) return 0;
    return this.totalExpenses() / this.expenses().length;
  });

  transactionCount = computed(() => {
    return this.expenses().length;
  });
}
