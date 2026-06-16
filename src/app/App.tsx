import { useTodo } from '@/hooks/useTodo';
import { TodoForm } from '@components/TodoForm';
import { TodoStats } from '@components/TodoStats';
import { TodoList } from '@components/TodoList';
import { TodoFilter } from '@components/TodoFilter';

function App() {
  const {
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
  } = useTodo();

  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:px-6">
      <div className="mx-auto max-w-md w-full">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold leading-tight text-slate-900">Tasks</h1>
          <p className="mt-2 text-slate-500 text-sm">Organize your day efficiently</p>
        </header>

        <main className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 bg-slate-50/30">
            <TodoForm
              inputText={inputText}
              inputRef={inputRef}
              onInputChange={setInputText}
              onAdd={addTodo}
            />
          </div>

          <div className="px-6 py-3 bg-white border-b border-slate-50">
            <TodoFilter current={filter} onChange={setFilter} />
          </div>

          <section className="max-h-100 overflow-y-auto custom-scrollbar">
            <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
          </section>

          <footer className="px-6 py-4 bg-slate-50/50 border-t border-slate-100">
            <TodoStats stats={stats} onClearCompleted={clearCompleted} />
          </footer>
        </main>

        <p className="mt-8 text-center text-xs text-slate-400">
          Press <kbd className="font-sans font-semibold text-slate-500">Enter</kbd> to add a task
        </p>
      </div>
    </div>
  );
}

export default App;
