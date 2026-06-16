type DemoPanelProps = {
  title: string;
  badge: string;
  badgeColor?: "blue" | "green" | "purple" | "orange";
  description: string;
  children: React.ReactNode;
  codeHint: string;
};

const badgeStyles = {
  blue: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
  green: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200",
  purple: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200",
  orange: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200",
};

export function DemoPanel({
  title,
  badge,
  badgeColor = "blue",
  description,
  children,
  codeHint,
}: DemoPanelProps) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyles[badgeColor]}`}
        >
          {badge}
        </span>
      </div>
      <p className="mb-6 text-zinc-600 dark:text-zinc-400">{description}</p>
      <div className="mb-6 rounded-lg border border-zinc-100 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
        {children}
      </div>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs text-zinc-100">
        <code>{codeHint}</code>
      </pre>
    </section>
  );
}
