import { useMemo } from 'react';
import { useGetTasksQuery } from './api/tasksApi';
import { Board } from './components/Board';
import { Filters } from './components/Filters';
import { TaskForm } from './components/TaskForm';
import { filterTasks } from './features/filters/filterTasks';
import { useAppSelector } from './store/hooks';
import type { Task } from './types';

const NO_TASKS: Task[] = [];

export function App() {
  const { data: tasks = NO_TASKS, isLoading, isError, refetch } = useGetTasksQuery();
  const filters = useAppSelector((state) => state.filters);
  const visibleTasks = useMemo(() => filterTasks(tasks, filters), [tasks, filters]);

  return (
    <main className="page">
      <header className="page-head">
        <h1>Task Board</h1>
        <p className="muted">React · TypeScript · Redux Toolkit · RTK Query</p>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <section className="card" aria-labelledby="new-task-title">
            <h2 id="new-task-title">New task</h2>
            <TaskForm />
          </section>
          <Filters total={tasks.length} shown={visibleTasks.length} />
        </aside>

        <div className="content">
          {isLoading && <p className="muted">Loading…</p>}
          {isError && (
            <p className="error" role="alert">
              Could not load tasks.{' '}
              <button type="button" className="link" onClick={() => void refetch()}>
                Try again
              </button>
            </p>
          )}
          {!isLoading && !isError && <Board tasks={visibleTasks} />}
        </div>
      </div>

      <footer className="muted">Demo project · tasks are saved in your browser (localStorage)</footer>
    </main>
  );
}
