import React from 'react';
import { CheckCircle, Plus } from 'lucide-react';
import { FilterType } from '../types/Todo';

interface EmptyStateProps {
  filter: FilterType;
  hasAnyTodos: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ filter, hasAnyTodos }) => {
  const getEmptyMessage = () => {
    if (!hasAnyTodos) {
      return {
        icon: <Plus className="w-12 h-12 text-gray-300" />,
        title: "No tasks yet",
        message: "Add your first task to get started!"
      };
    }

    switch (filter) {
      case 'active':
        return {
          icon: <CheckCircle className="w-12 h-12 text-green-300" />,
          title: "All caught up!",
          message: "You have no active tasks. Great job!"
        };
      case 'completed':
        return {
          icon: <CheckCircle className="w-12 h-12 text-gray-300" />,
          title: "No completed tasks",
          message: "Complete some tasks to see them here."
        };
      default:
        return {
          icon: <Plus className="w-12 h-12 text-gray-300" />,
          title: "No tasks found",
          message: "Try changing your filter or add a new task."
        };
    }
  };

  const { icon, title, message } = getEmptyMessage();

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-sm">{message}</p>
    </div>
  );
};
