import type { Filter } from '../types/Todo';

interface TodoFilterProps {
  current: Filter;
  onChange: (filter: Filter) => void;
}

function TodoFilter({ current, onChange }: TodoFilterProps) {
  const filters: Filter[] = ['all', 'active', 'completed'];

  return (
    <div style={{ margin: '16px 0' }}>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          style={{
            marginRight: 8,
            padding: '4px 10px',
            borderRadius: 4,
            border: '1px solid #ccc',
            background: current === filter ? '#ddd' : 'transparent',
            cursor: 'pointer',
          }}
        >
          {filter}
        </button>

      ))}
    </div>
  );
}

export default TodoFilter;
