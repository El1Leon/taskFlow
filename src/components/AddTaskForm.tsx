"use client";

import { useRef, useState } from "react";
import { createTask } from "@/actions/tasks";

type Category = { id: string; name: string };

export function AddTaskForm({ categories }: { categories: Category[] }) {
  const [expanded, setExpanded] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    await createTask(formData);
    formRef.current?.reset();
    setExpanded(false);
  }

  return (
    <form ref={formRef} action={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 rounded-full border-2 border-gray-200 flex-shrink-0" />
        <input
          name="title"
          type="text"
          placeholder="Add a new task…"
          required
          onFocus={() => setExpanded(true)}
          className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors flex-shrink-0"
        >
          Add
        </button>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-3 gap-2">
          <input
            name="dueDate"
            type="date"
            className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 outline-none focus:border-blue-300 col-span-1"
          />
          <select
            name="priority"
            defaultValue="MEDIUM"
            className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 outline-none focus:border-blue-300"
          >
            <option value="HIGH">High priority</option>
            <option value="MEDIUM">Medium priority</option>
            <option value="LOW">Low priority</option>
          </select>
          <select
            name="categoryId"
            className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 outline-none focus:border-blue-300"
          >
            <option value="">No category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      )}
    </form>
  );
}
