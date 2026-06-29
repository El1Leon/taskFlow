const styles: Record<string, string> = {
  HIGH: "bg-red-100 text-red-700 border border-red-200",
  MEDIUM: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  LOW: "bg-green-100 text-green-700 border border-green-200",
};

export function PriorityBadge({ priority }: { priority: string }) {
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${styles[priority] ?? styles.MEDIUM}`}>
      {priority.charAt(0) + priority.slice(1).toLowerCase()}
    </span>
  );
}
