import React from 'react';
import type { Todo } from '@/types/todo';
import { Check, Trash2 } from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem = React.memo(({ todo, onToggle, onDelete }: TodoItemProps) => {
  return (
    <div className="group flex items-center gap-4 px-6 py-4 transition-all duration-200">
      <button
        onClick={() => onToggle(todo.id)}
        className={`
          flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all
          ${
            todo.completed
              ? 'bg-emerald-500 border-emerald-500 text-white'
              : 'border-slate-200 bg-white hover:border-emerald-400'
          }
        `}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <span
        className={`flex-1 text-[15px] transition-all duration-300 cursor-pointer select-none
          ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-700'}
        `}
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg"
        aria-label="Удалить задачу"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
});
