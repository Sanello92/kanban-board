import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { readTasks, writeTasks } from '../src/api/storage';
import { TaskForm } from '../src/components/TaskForm';
import { renderWithStore } from './renderWithStore';

describe('TaskForm', () => {
  it('shows an accessible error and saves nothing when the title is empty', async () => {
    writeTasks([]);
    const user = userEvent.setup();
    renderWithStore(<TaskForm />);

    await user.click(screen.getByRole('button', { name: 'Add task' }));

    const title = screen.getByLabelText('Title');
    expect(title).toHaveAttribute('aria-invalid', 'true');
    expect(title).toHaveAccessibleDescription('Enter a title');
    expect(readTasks()).toEqual([]);
  });

  it('saves a valid task and clears the form', async () => {
    writeTasks([]);
    const user = userEvent.setup();
    renderWithStore(<TaskForm />);

    await user.type(screen.getByLabelText('Title'), 'Buy milk');
    await user.type(screen.getByLabelText('Description (optional)'), '2 litres');
    await user.selectOptions(screen.getByLabelText('Priority'), 'high');
    await user.click(screen.getByRole('button', { name: 'Add task' }));

    await waitFor(() => expect(screen.getByLabelText('Title')).toHaveValue(''));
    expect(readTasks()).toEqual([
      expect.objectContaining({ title: 'Buy milk', description: '2 litres', priority: 'high', status: 'todo' }),
    ]);
    expect(screen.getByLabelText('Priority')).toHaveValue('medium');
  });
});
