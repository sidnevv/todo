import type { Filter } from '@/types/todo';
import { clsx } from '@/lib';

interface TodoFilterProps {
  current: Filter;
  onChange: (filter: Filter) => void;
}

export const TodoFilter = ({ current, onChange }: TodoFilterProps) => {
  const filters: { label: string; value: Filter }[] = [
    { label: 'Все', value: 'all' },
    { label: 'Активные', value: 'active' },
    { label: 'Завершённые', value: 'completed' },
  ];

  return (
    <div className="inline-flex p-1 bg-slate-100 rounded-xl w-full sm:w-auto">
      {filters.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={clsx(
            'flex-1 px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200',
            current === value
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
