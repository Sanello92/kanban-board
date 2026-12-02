import { PRIORITIES, PRIORITY_LABELS } from '../constants';
import { filtersReset, priorityChanged, searchChanged, type PriorityFilter } from '../features/filters/filtersSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

interface Props {
  total: number;
  shown: number;
}

export function Filters({ total, shown }: Props) {
  const dispatch = useAppDispatch();
  const { search, priority } = useAppSelector((state) => state.filters);
  const active = search !== '' || priority !== 'all';

  return (
    <section className="card filters" aria-label="Filters">
      <div className="field">
        <label htmlFor="filter-search">Search tasks</label>
        <input
          id="filter-search"
          type="search"
          value={search}
          onChange={(e) => dispatch(searchChanged(e.target.value))}
          placeholder="Title or description"
        />
      </div>

      <div className="field">
        <label htmlFor="filter-priority">Filter by priority</label>
        <select
          id="filter-priority"
          value={priority}
          onChange={(e) => dispatch(priorityChanged(e.target.value as PriorityFilter))}
        >
          <option value="all">All</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </option>
          ))}
        </select>
      </div>

      <p className="muted summary" aria-live="polite">
        Showing {shown} of {total}
      </p>
      {active && (
        <button type="button" className="link" onClick={() => dispatch(filtersReset())}>
          Reset filters
        </button>
      )}
    </section>
  );
}
