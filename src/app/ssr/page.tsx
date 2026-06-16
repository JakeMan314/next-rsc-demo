import { DemoPanel } from "@/components/DemoPanel";
import { fetchServerTime } from "@/lib/demo-data";
import { logServer } from "@/lib/log";

export const dynamic = "force-dynamic";

export default async function SsrPage() {
  logServer("page.tsx /ssr", "force-dynamic");
  const data = await fetchServerTime("SSR — rendered per request", {
    cache: "no-store",
  });

  return (
    <DemoPanel
      title="Server-Side Rendering"
      badge="SSR"
      badgeColor="blue"
      description="This page opts into dynamic rendering. Every request hits the server, fetches fresh data, and returns new HTML. Refresh the page — the timestamp and random value change every time."
      codeHint={`// app/ssr/page.tsx
export const dynamic = 'force-dynamic';

export default async function Page() {
  const data = await fetch(url, { cache: 'no-store' });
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
          <dt className="font-medium text-zinc-500">Source</dt>
          <dd>{data.source}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs text-zinc-500">
        Tip: refresh this page a few times and watch the values update on every
        load.
      </p>
    </DemoPanel>
  );
}
