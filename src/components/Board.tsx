import { STATUS_LABELS, STATUSES } from '../constants';
import type { Task } from '../types';
import { TaskCard } from './TaskCard';

interface Props {
  tasks: Task[];
}

export function Board({ tasks }: Props) {
  return (
    <div className="board">
      {STATUSES.map((status) => {
        const columnTasks = tasks.filter((task) => task.status === status);
        const headingId = `column-${status}`;

        return (
          <section key={status} className="column" aria-labelledby={headingId}>
            <h2 id={headingId}>
              {STATUS_LABELS[status]} <span className="count">{columnTasks.length}</span>
            </h2>
            {columnTasks.length === 0 ? (
              <p className="muted empty">No tasks</p>
            ) : (
              <ul className="task-list">
                {columnTasks.map((task) => (
                  <li key={task.id}>
                    <TaskCard task={task} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
