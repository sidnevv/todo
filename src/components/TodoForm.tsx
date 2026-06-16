import * as React from 'react';
import { Plus } from 'lucide-react';

interface TodoFormProps {
  inputText: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onInputChange: (text: string) => void;
  onAdd: () => void;
}

export const TodoForm = ({ inputText, inputRef, onInputChange, onAdd }: TodoFormProps) => {
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} className="group relative flex items-center gap-2">
      <div className="relative flex-1">
        <input
          ref={inputRef}
          type="text"
          value={inputText}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Что нужно сделать?"
          className="w-full rounded-xl bg-slate-100 px-4 py-3 pl-4 pr-12
                     text-slate-700 outline-none transition-all duration-200
                     placeholder:text-slate-400
                     focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:shadow-sm"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2
                     rounded-lg bg-blue-600 text-white shadow-md shadow-blue-200
                     transition-all duration-200
                     hover:bg-blue-700 hover:shadow-lg
                     active:scale-95
                     disabled:opacity-0 disabled:scale-90"
        >
          <Plus size={20} strokeWidth={2.5} />
        </button>
      </div>
    </form>
  );
};
