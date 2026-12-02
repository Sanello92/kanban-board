import { useDeleteTaskMutation, useUpdateTaskMutation } from '../api/tasksApi';
import { PRIORITY_LABELS, STATUS_LABELS, STATUSES } from '../constants';
import type { Task } from '../types';

interface Props {
  task: Task;
}

export function TaskCard({ task }: Props) {
  const [updateTask, { isLoading: moving }] = useUpdateTaskMutation();
  const [deleteTask, { isLoading: deleting }] = useDeleteTaskMutation();

  const index = STATUSES.indexOf(task.status);
  const previous = STATUSES[index - 1];
  const next = STATUSES[index + 1];
  const busy = moving || deleting;

  return (
    <article className={`task priority-${task.priority}`} aria-label={task.title}>
      <div className="task-head">
        <h3>{task.title}</h3>
        <span className={`badge ${task.priority}`}>{PRIORITY_LABELS[task.priority]}</span>
      </div>
      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-actions">
        {previous && (
          <button
            type="button"
            className="secondary"
            disabled={busy}
            onClick={() => void updateTask({ id: task.id, status: previous })}
            aria-label={`Move "${task.title}" to ${STATUS_LABELS[previous]}`}
            title={`Move to ${STATUS_LABELS[previous]}`}
          >
            ←
          </button>
        )}
        {next && (
          <button
            type="button"
            className="secondary"
            disabled={busy}
            onClick={() => void updateTask({ id: task.id, status: next })}
            aria-label={`Move "${task.title}" to ${STATUS_LABELS[next]}`}
            title={`Move to ${STATUS_LABELS[next]}`}
          >
            →
          </button>
        )}
        <button
          type="button"
          className="danger"
          disabled={busy}
          onClick={() => void deleteTask(task.id)}
          aria-label={`Delete "${task.title}"`}
          title="Delete"
        >
          ✕
        </button>
      </div>
    </article>
  );
}
