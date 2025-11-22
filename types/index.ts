export type ColumnId = 'todo' | 'in-progress' | 'completed';

export interface Todo {
  id: string;
  content: string;
  column: ColumnId;
  createdAt: Date;
}

export interface Column {
  id: ColumnId;
  title: string;
}
