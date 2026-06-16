import { DemoPanel } from "@/components/DemoPanel";
import { fetchServerTime } from "@/lib/demo-data";
import { logServer } from "@/lib/log";

export const revalidate = 30;

export default async function IsrPage() {
  logServer("page.tsx /isr", "revalidate=30");
  const data = await fetchServerTime("ISR — cached, revalidates every 30s", {
    next: { revalidate: 30 },
  });

  return (
    <DemoPanel
      title="Incremental Static Regeneration"
      badge="ISR"
      badgeColor="green"
      description="This page is statically generated and cached. After 30 seconds, the next visitor triggers a background revalidation. Refresh within 30s — values stay the same. Wait 30s+ and refresh — they update."
      codeHint={`// app/isr/page.tsx
export const revalidate = 30;

export default async function Page() {
  const data = await fetch(url, { next: { revalidate: 30 } });
  return <div>{data}</div>;
}`}
    >
      <dl className="grid gap-3 text-sm">
        <div>
          <dt className="font-medium text-zinc-500">Rendered at</dt>
          <dd className="font-mono">{data.renderedAt}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500">Random value</dt>
          <dd className="font-mono">{data.random}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500">Revalidate interval</dt>
          <dd className="font-mono">30 seconds</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500">Source</dt>
          <dd>{data.source}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs text-zinc-500">
        Tip: in production, run{" "}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">
          npm run build && npm start
        </code>{" "}
        to see ISR caching behavior clearly.
      </p>
    </DemoPanel>
  );
}
