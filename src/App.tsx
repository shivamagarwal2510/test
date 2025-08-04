import React from 'react';
import { CheckSquare } from 'lucide-react';
import { AddTodo } from './components/AddTodo';
import { TodoItem } from './components/TodoItem';
import { FilterButtons } from './components/FilterButtons';
import { EmptyState } from './components/EmptyState';
import { TodoStats } from './components/TodoStats';
import { useTodos } from './hooks/useTodos';

function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    stats
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CheckSquare className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Todo App
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Stay organized and productive with your personal task manager
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Todo Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Add Todo Form */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <AddTodo onAdd={addTodo} />
              
              {/* Filter Buttons */}
              <FilterButtons
                currentFilter={filter}
                onFilterChange={setFilter}
                stats={stats}
              />
            </div>

            {/* Todo List */}
            <div className="space-y-3">
              {todos.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <EmptyState filter={filter} hasAnyTodos={stats.total > 0} />
                </div>
              ) : (
                todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onUpdate={updateTodo}
                  />
                ))
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <TodoStats stats={stats} onClearCompleted={clearCompleted} />
            
            {/* Tips Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium text-gray-900 mb-3">💡 Tips</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Click on a task to edit it</li>
                <li>• Use Enter to save, Esc to cancel</li>
                <li>• Tasks are automatically saved</li>
                <li>• Filter to focus on what matters</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
