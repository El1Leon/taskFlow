"use client";

import { useRef } from "react";
import { createCategory } from "@/actions/tasks";

export function AddCategoryForm() {
  const ref = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    await createCategory(formData);
    ref.current?.reset();
  }

  return (
    <form ref={ref} action={handleSubmit} className="flex gap-2 mt-3">
      <input
        name="name"
        type="text"
        placeholder="New category…"
        required
        className="flex-1 text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 placeholder-gray-400 outline-none focus:border-blue-300"
      />
      <button
        type="submit"
        className="text-xs text-blue-600 hover:text-blue-700 font-medium px-2 flex-shrink-0"
      >
        Add
      </button>
    </form>
  );
}
