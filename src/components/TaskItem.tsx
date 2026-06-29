"use client";

import { toggleTask, deleteTask } from "@/actions/tasks";
import { PriorityBadge } from "./PriorityBadge";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  dueDate: Date | null;
  priority: string;
  category: { name: string } | null;
};

function formatDate(date: Date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const diff = d.getTime() - today.getTime();
  const days = Math.round(diff / 86400000);

  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days === -1) return "Yesterday";
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function TaskItem({ task }: { task: Task }) {
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  return (
    <div className={`group flex items-start gap-3 p-4 rounded-xl border transition-all ${
      task.completed ? "bg-gray-50 border-gray-100 opacity-60" : "bg-white border-gray-200 hover:border-blue-200 hover:shadow-sm"
    }`}>
      <button
        onClick={() => { toggleTask(task.id).catch(console.error); }}
        className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
          task.completed
            ? "bg-blue-500 border-blue-500"
            : "border-gray-300 hover:border-blue-400"
        }`}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
      >
        {task.completed && (
          <svg className="w-full h-full text-white p-0.5" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${task.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
          {task.title}
        </p>
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <PriorityBadge priority={task.priority} />
          {task.category && (
            <span className="text-xs text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
              {task.category.name}
            </span>
          )}
          {task.dueDate && (
            <span className={`text-xs px-2 py-0.5 rounded-full border ${
              isOverdue
                ? "bg-red-50 text-red-600 border-red-200"
                : "bg-gray-50 text-gray-500 border-gray-200"
            }`}>
              {isOverdue ? "Overdue · " : ""}{formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => { deleteTask(task.id).catch(console.error); }}
        className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all flex-shrink-0 mt-0.5"
        aria-label="Delete task"
      >
        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
