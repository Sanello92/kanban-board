import { useState, type FormEvent } from 'react';
import { useAddTaskMutation } from '../api/tasksApi';
import { PRIORITIES, PRIORITY_LABELS } from '../constants';
import type { Priority } from '../types';
import { TITLE_MAX_LENGTH, validateTask, type TaskErrors } from '../validation';

export function TaskForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [errors, setErrors] = useState<TaskErrors>({});
  const [saveError, setSaveError] = useState('');
  const [addTask, { isLoading }] = useAddTaskMutation();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSaveError('');

    const { value, errors: formErrors } = validateTask(title, description, priority);
    setErrors(formErrors);
    if (!value) return;

    try {
      await addTask(value).unwrap();
      setTitle('');
      setDescription('');
      setPriority('medium');
    } catch (error) {
      setSaveError((error as { message?: string }).message ?? 'Could not save the task');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="task-title">Title</label>
        <input
          id="task-title"
          value={title}
          maxLength={TITLE_MAX_LENGTH}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'task-title-error' : undefined}
          placeholder="What needs to be done?"
        />
        {errors.title && (
          <span id="task-title-error" className="error">
            {errors.title}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="task-description">Description (optional)</label>
        <textarea
          id="task-description"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'task-description-error' : undefined}
        />
        {errors.description && (
          <span id="task-description-error" className="error">
            {errors.description}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="task-priority">Priority</label>
        <select id="task-priority" value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Saving…' : 'Add task'}
      </button>
      {saveError && (
        <p className="error" role="alert">
          {saveError}
        </p>
      )}
    </form>
  );
}
