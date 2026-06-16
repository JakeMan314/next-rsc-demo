import Link from "next/link";
import { logServer } from "@/lib/log";

const examples = [
  {
    href: "/rsc",
    title: "RSC",
    subtitle: "React Server Components",
    description:
      "Default in App Router. Runs on the server, zero client JS for the component itself.",
    color: "border-purple-200 dark:border-purple-900",
  },
  {
    href: "/ssr",
    title: "SSR",
    subtitle: "Server-Side Rendering",
    description:
      "Rendered on the server for every request. Great for personalized or always-fresh data.",
    color: "border-blue-200 dark:border-blue-900",
  },
  {
    href: "/isr",
    title: "ISR",
    subtitle: "Incremental Static Regeneration",
    description:
      "Static HTML cached at build time, then revalidated on a timer. Fast + periodically fresh.",
    color: "border-green-200 dark:border-green-900",
  },
  {
    href: "/csr",
    title: "CSR",
    subtitle: "Client-Side Rendering",
    description:
      "Shell renders on the server, data loads in the browser via useEffect + fetch.",
    color: "border-orange-200 dark:border-orange-900",
  },
  {
    href: "/revalidate",
    title: "Revalidate",
    subtitle: "SSR + Client interactivity",
    description:
      "Cached server data invalidated on-demand via a client button + Server Action.",
    color: "border-teal-200 dark:border-teal-900",
  },
];

export default function Home() {
  logServer("page.tsx /", "home router");
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Next.js Rendering Strategies
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Pick a strategy to see it in action.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {examples.map((example) => (
          <Link
            key={example.href}
            href={example.href}
            prefetch={false}
            className={`rounded-xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:bg-zinc-950 ${example.color}`}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              {example.title}
            </p>
            <h2 className="mt-1 text-lg font-semibold">{example.subtitle}</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {example.description}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
