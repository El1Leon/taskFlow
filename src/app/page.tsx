import { getTasks, getCategories, type Priority } from "@/actions/tasks";
import { AddTaskForm } from "@/components/AddTaskForm";
import { TaskItem } from "@/components/TaskItem";
import { Sidebar } from "@/components/Sidebar";

type SearchParams = Promise<{ category?: string; priority?: string }>;
type Task = Awaited<ReturnType<typeof getTasks>>[number];
type Category = Awaited<ReturnType<typeof getCategories>>[number];

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const { category, priority } = await searchParams;

  const [tasks, categories]: [Task[], Category[]] = await Promise.all([
    getTasks(category, priority as Priority | undefined),
    getCategories(),
  ]);

  const activeCategory = categories.find((c) => c.id === category);
  const completed = tasks.filter((t) => t.completed);
  const pending = tasks.filter((t) => !t.completed);

  const heading = activeCategory
    ? activeCategory.name
    : priority
    ? `${priority.charAt(0) + priority.slice(1).toLowerCase()} Priority`
    : "All Tasks";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12M2 8h8M2 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight">TaskFlow</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8 flex gap-8">
        <Sidebar
          categories={categories}
          activeCategoryId={category}
          activePriority={priority}
        />

        <main className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold text-gray-900">{heading}</h2>
            <span className="text-sm text-gray-400">
              {pending.length} remaining
            </span>
          </div>

          <AddTaskForm categories={categories} />

          {pending.length > 0 && (
            <div className="mt-4 space-y-2">
              {pending.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          )}

          {completed.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Completed ({completed.length})
              </p>
              <div className="space-y-2">
                {completed.map((task) => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}

          {tasks.length === 0 && (
            <div className="mt-16 text-center text-gray-400">
              <p className="text-4xl mb-3">✓</p>
              <p className="text-sm font-medium">No tasks here yet</p>
              <p className="text-xs mt-1">Add one above to get started</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
