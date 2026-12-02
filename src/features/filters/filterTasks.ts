import type { Task } from '../../types';
import type { FiltersState } from './filtersSlice';

/** Pure function: keeps tasks that match the search text (title or description) and the selected priority. */
export function filterTasks(tasks: Task[], { search, priority }: FiltersState): Task[] {
  const query = search.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesPriority = priority === 'all' || task.priority === priority;
    const matchesSearch =
      query === '' || task.title.toLowerCase().includes(query) || task.description.toLowerCase().includes(query);
    return matchesPriority && matchesSearch;
  });
}
