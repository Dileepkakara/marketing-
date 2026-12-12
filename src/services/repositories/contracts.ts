import type { Expense, FieldTask, Visit } from '../../types';

export interface TaskRepository {
  list(): Promise<FieldTask[]>;
  updateStatus(id: string, status: FieldTask['status']): Promise<FieldTask>;
}
export interface VisitRepository {
  list(): Promise<Visit[]>;
  create(visit: Visit): Promise<Visit>;
}
export interface ExpenseRepository {
  list(): Promise<Expense[]>;
  create(expense: Expense): Promise<Expense>;
}
