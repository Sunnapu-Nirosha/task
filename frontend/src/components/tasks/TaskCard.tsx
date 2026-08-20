"use client";

import { Task } from '@/app/tasks/page';
import { Calendar, AlertCircle } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';

export default function TaskCard({ task, onEdit }: { task: Task; onEdit: () => void }) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: () => api.delete(`/tasks/${task.id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  const priorityColors: Record<string, string> = {
    HIGH: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400',
    MEDIUM: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400',
    LOW: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400',
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-900 dark:text-gray-100 line-clamp-2">{task.title}</h4>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={onEdit} className="text-blue-500 hover:text-blue-600 text-sm">Edit</button>
          <button onClick={() => deleteMutation.mutate()} className="text-red-500 hover:text-red-600 text-sm">Del</button>
        </div>
      </div>
      
      {task.description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 mb-4">{task.description}</p>
      )}

      <div className="flex items-center justify-between mt-4">
        <div className={`text-xs font-medium px-2 py-1 rounded flex items-center gap-1 ${priorityColors[task.priority] || priorityColors.MEDIUM}`}>
          <AlertCircle size={12} />
          {task.priority}
        </div>
        
        {task.dueDate && (
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <Calendar size={12} />
            {new Date(task.dueDate).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
}
