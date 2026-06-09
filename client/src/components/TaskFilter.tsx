import './TaskFilter.css'

export type Filter = 'all' | 'active' | 'completed'

interface TaskFilterProps {
  filter: Filter
  onChange: (filter: Filter) => void
  counts: { all: number; active: number; completed: number }
}

function TaskFilter({ filter, onChange, counts }: TaskFilterProps) {
  const options: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: counts.all },
    { value: 'active', label: 'Active', count: counts.active },
    { value: 'completed', label: 'Done', count: counts.completed },
  ]

  return (
    <div className="task-filter" role="tablist" aria-label="Filter tasks">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="tab"
          aria-selected={filter === opt.value}
          className={`task-filter__btn${filter === opt.value ? ' task-filter__btn--active' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
          <span className="task-filter__count">{opt.count}</span>
        </button>
      ))}
    </div>
  )
}

export default TaskFilter
