interface TodoStatsProps {
  stats: { total: number; active: number; completed: number };
  onClearCompleted?: () => void;
}

export const TodoStats = ({ stats, onClearCompleted }: TodoStatsProps) => {
  const { total, active, completed } = stats;

  if (total === 0) return null;

  return (
    <div className="flex items-center justify-between px-2 text-[13px] font-medium tracking-tight">
      <div className="flex gap-4 text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          {active} {active === 1 ? 'активная' : 'активных'}
        </span>

        {completed > 0 && (
          <span className="flex items-center gap-1.5 text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {completed} готово
          </span>
        )}
      </div>

      {onClearCompleted && completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-slate-400 hover:text-red-500 transition-colors duration-200"
        >
          Очистить выполненные
        </button>
      )}
    </div>
  );
};
