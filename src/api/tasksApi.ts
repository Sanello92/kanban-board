import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { NewTask, Task, TaskChanges } from '../types';
import { createId, readTasks, writeTasks } from './storage';

export interface StorageError {
  message: string;
}

/** Runs a storage operation and turns a thrown error into an RTK Query `error` result. */
function run<T>(operation: () => T): { data: T } | { error: StorageError } {
  try {
    return { data: operation() };
  } catch (error) {
    return { error: { message: error instanceof Error ? error.message : 'Storage is not available' } };
  }
}

/**
 * Tasks API built with RTK Query.
 * There is no backend: `fakeBaseQuery` + `queryFn` keep the data in localStorage, but components use it exactly like a
 * REST API (generated hooks, caching, loading/error flags, tag invalidation). Swapping in `fetchBaseQuery` later
 * would not change any component.
 */
export const tasksApi = createApi({
  reducerPath: 'tasksApi',
  baseQuery: fakeBaseQuery<StorageError>(),
  tagTypes: ['Task'],
  endpoints: (build) => ({
    getTasks: build.query<Task[], void>({
      queryFn: () => run(readTasks),
      providesTags: ['Task'],
    }),

    addTask: build.mutation<Task, NewTask>({
      queryFn: (input) =>
        run(() => {
          const task: Task = { ...input, id: createId(), status: 'todo', createdAt: new Date().toISOString() };
          writeTasks([...readTasks(), task]);
          return task;
        }),
      invalidatesTags: ['Task'],
    }),

    updateTask: build.mutation<Task, TaskChanges>({
      queryFn: ({ id, ...changes }) => {
        const tasks = readTasks();
        const index = tasks.findIndex((task) => task.id === id);
        if (index === -1) return { error: { message: 'Task not found' } };

        return run(() => {
          const updated: Task = { ...tasks[index], ...changes };
          tasks[index] = updated;
          writeTasks(tasks);
          return updated;
        });
      },
      invalidatesTags: ['Task'],
    }),

    deleteTask: build.mutation<{ id: string }, string>({
      queryFn: (id) =>
        run(() => {
          writeTasks(readTasks().filter((task) => task.id !== id));
          return { id };
        }),
      invalidatesTags: ['Task'],
    }),
  }),
});

export const { useGetTasksQuery, useAddTaskMutation, useUpdateTaskMutation, useDeleteTaskMutation } = tasksApi;
