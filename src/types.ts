export type Status = 'todo' | 'in-progress' | 'done';
export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  createdAt: string;
}

/** What the user enters in the form; id, status and date are set when the task is created. */
export interface NewTask {
  title: string;
  description: string;
  priority: Priority;
}

/** Fields that can change after a task is created. */
export type TaskChanges = Pick<Task, 'id'> & Partial<Pick<Task, 'title' | 'description' | 'status' | 'priority'>>;
