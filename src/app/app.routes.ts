import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { AddExpense } from './components/add-expense/add-expense';
import { EditExpense } from './components/edit-expense/edit-expense';
import { ExpenseList } from './components/expense-list/expense-list';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'add-expense', component: AddExpense },
  { path: 'edit-expense/:id', component: EditExpense },
  { path: 'expenses', component: ExpenseList },
];
