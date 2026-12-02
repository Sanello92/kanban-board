import { describe, expect, it } from 'vitest';
import { readTasks, SEED_TASKS, STORAGE_KEY, writeTasks } from '../src/api/storage';
import { tasksApi } from '../src/api/tasksApi';
import { makeStore } from '../src/store/store';
import { makeTask } from './fixtures';

async function loadTasks(store = makeStore()) {
  const result = await store.dispatch(tasksApi.endpoints.getTasks.initiate(undefined, { forceRefetch: true }));
  return result.data;
}

describe('storage', () => {
  it('returns demo tasks on the first visit', () => {
    expect(readTasks()).toEqual(SEED_TASKS);
  });

  it('returns an empty list when the saved data is broken', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(readTasks()).toEqual([]);
  });
});

describe('tasksApi', () => {
  it('loads tasks from storage', async () => {
    writeTasks([makeTask()]);
    expect(await loadTasks()).toEqual([makeTask()]);
  });

  it('adds a task to the "To do" column and saves it', async () => {
    writeTasks([]);
    const store = makeStore();

    const task = await store.dispatch(
      tasksApi.endpoints.addTask.initiate({ title: 'Buy milk', description: '', priority: 'low' }),
    ).unwrap();

    expect(task).toMatchObject({ title: 'Buy milk', status: 'todo', priority: 'low' });
    expect(task.id).toBeTruthy();
    expect(readTasks()).toEqual([task]);
    expect(await loadTasks(store)).toEqual([task]);
  });

  it('updates a task', async () => {
    writeTasks([makeTask()]);
    const store = makeStore();

    const updated = await store.dispatch(
      tasksApi.endpoints.updateTask.initiate({ id: 'task-1', status: 'done' }),
    ).unwrap();

    expect(updated.status).toBe('done');
    expect(readTasks()[0].status).toBe('done');
  });

  it('returns an error when updating a task that does not exist', async () => {
    writeTasks([]);
    const result = await makeStore().dispatch(tasksApi.endpoints.updateTask.initiate({ id: 'missing', status: 'done' }));

    expect(result).toEqual({ error: { message: 'Task not found' } });
  });

  it('deletes a task', async () => {
    writeTasks([makeTask(), makeTask({ id: 'task-2', title: 'Second' })]);

    await makeStore().dispatch(tasksApi.endpoints.deleteTask.initiate('task-1')).unwrap();

    expect(readTasks().map((task) => task.id)).toEqual(['task-2']);
  });
});
