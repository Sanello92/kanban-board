import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { readTasks, writeTasks } from '../src/api/storage';
import { App } from '../src/App';
import { boardTasks } from './fixtures';
import { renderWithStore } from './renderWithStore';

const column = (name: RegExp) => screen.getByRole('region', { name });

describe('App', () => {
  it('shows every task in its column', async () => {
    writeTasks(boardTasks);
    renderWithStore(<App />);

    expect(await screen.findByText('Write tests')).toBeInTheDocument();
    expect(within(column(/^to do/i)).getByText('Write tests')).toBeInTheDocument();
    expect(within(column(/^in progress/i)).getByText('Review pull request')).toBeInTheDocument();
    expect(within(column(/^done/i)).getByText('Deploy to Pages')).toBeInTheDocument();
  });

  it('adds a new task to the "To do" column', async () => {
    writeTasks(boardTasks);
    const user = userEvent.setup();
    renderWithStore(<App />);
    await screen.findByText('Write tests');

    await user.type(screen.getByLabelText('Title'), 'Prepare demo');
    await user.click(screen.getByRole('button', { name: 'Add task' }));

    expect(await within(column(/^to do/i)).findByText('Prepare demo')).toBeInTheDocument();
  });

  it('moves a task to the next column', async () => {
    writeTasks(boardTasks);
    const user = userEvent.setup();
    renderWithStore(<App />);
    await screen.findByText('Write tests');

    await user.click(screen.getByRole('button', { name: 'Move "Write tests" to In progress' }));

    expect(await within(column(/^in progress/i)).findByText('Write tests')).toBeInTheDocument();
    expect(readTasks().find((task) => task.id === 'a')?.status).toBe('in-progress');
  });

  it('deletes a task', async () => {
    writeTasks(boardTasks);
    const user = userEvent.setup();
    renderWithStore(<App />);
    await screen.findByText('Deploy to Pages');

    await user.click(screen.getByRole('button', { name: 'Delete "Deploy to Pages"' }));

    await waitFor(() => expect(screen.queryByText('Deploy to Pages')).not.toBeInTheDocument());
    expect(within(column(/^done/i)).getByText('No tasks')).toBeInTheDocument();
  });

  it('filters tasks by search text and priority, then resets', async () => {
    writeTasks(boardTasks);
    const user = userEvent.setup();
    renderWithStore(<App />);
    await screen.findByText('Write tests');

    await user.type(screen.getByLabelText('Search tasks'), 'deploy');
    expect(screen.getByText('Showing 1 of 3')).toBeInTheDocument();
    expect(screen.queryByText('Write tests')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reset filters' }));
    await user.selectOptions(screen.getByLabelText('Filter by priority'), 'high');
    expect(screen.getByText('Showing 1 of 3')).toBeInTheDocument();
    expect(screen.getByText('Review pull request')).toBeInTheDocument();
  });
});
