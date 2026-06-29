import Link from "next/link";
import { AddCategoryForm } from "./AddCategoryForm";

type Category = { id: string; name: string };

type Props = {
  categories: Category[];
  activeCategoryId?: string;
  activePriority?: string;
};

const priorities = [
  { value: "HIGH", label: "High", dotColor: "bg-red-500" },
  { value: "MEDIUM", label: "Medium", dotColor: "bg-yellow-400" },
  { value: "LOW", label: "Low", dotColor: "bg-green-500" },
];

export function Sidebar({ categories, activeCategoryId, activePriority }: Props) {
  return (
    <aside className="w-56 flex-shrink-0">
      <nav className="space-y-1">
        <Link
          href="/"
          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            !activeCategoryId && !activePriority
              ? "bg-blue-50 text-blue-700"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <span className="text-base">📋</span> All Tasks
        </Link>
      </nav>

      <div className="mt-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">Priority</p>
        <nav className="space-y-1">
          {priorities.map((p) => (
            <Link
              key={p.value}
              href={`/?priority=${p.value}`}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                activePriority === p.value
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${p.dotColor}`} />
              {p.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">Categories</p>
        <nav className="space-y-1">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/?category=${c.id}`}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                activeCategoryId === c.id
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className="text-base">🏷️</span>
              <span className="truncate">{c.name}</span>
            </Link>
          ))}
        </nav>
        <AddCategoryForm />
      </div>
    </aside>
  );
}
