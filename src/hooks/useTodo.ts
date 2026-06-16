import { useCallback, useMemo, useRef, useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Filter, Todo } from '@/types/todo';

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
};

export const useTodo = () => {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [inputText, setInputText] = useState<string>('');
  const [filter, setFilter] = useState<Filter>('all');

  const inputRef = useRef<HTMLInputElement>(null);

  const addTodo = useCallback(() => {
    const trimmed: string = inputText.trim();
    if (!trimmed) return;
    const newTodo: Todo = {
      id: generateId(),
      text: trimmed,
      completed: false,
    };

    setTodos((prev: Todo[]): Todo[] => [newTodo, ...prev]);
    setInputText('');

    inputRef.current?.focus();
  }, [inputText, setTodos]);

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev: Todo[]): Todo[] =>
        prev.map(
          (todo: Todo): Todo => (todo.id === id ? { ...todo, completed: !todo.completed } : todo),
        ),
      );
    },
    [setTodos],
  );

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    },
    [setTodos],
  );

  const clearCompleted = useCallback(() => {
    setTodos((prev: Todo[]): Todo[] => prev.filter((todo: Todo): boolean => !todo.completed));
  }, [setTodos]);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo: Todo): boolean => !todo.completed);
      case 'completed':
        return todos.filter((todo: Todo): boolean => todo.completed);
      case 'all':
      default:
        return todos;
    }
  }, [filter, todos]);

  const stats: { total: number; active: number; completed: number } = useMemo(() => {
    const total: number = todos.length;
    const completed: number = todos.filter((todo) => todo.completed).length;
    const active: number = total - completed;
    return { total, active, completed };
  }, [todos]);

  return {
    todos,
    filteredTodos,
    filter,
    inputText,
    inputRef,
    stats,
    setInputText,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
  };
};
