import { TodoItem } from '@/components/TodoItem';
import type { Todo } from '@/types/todo';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoList = ({ todos, onToggle, onDelete }: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-slate-400 text-sm italic">Список задач пуст</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {todos.map((todo: Todo) => (
        <li className="group transition-colors hover:bg-slate-50/50">
          <TodoItem todo={todo} onDelete={onDelete} onToggle={onToggle} />
        </li>
      ))}
    </ul>
  );
};
