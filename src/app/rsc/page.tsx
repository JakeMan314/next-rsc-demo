import { DemoPanel } from "@/components/DemoPanel";
import { getServerTime } from "@/lib/demo-data";
import { logServer } from "@/lib/log";

export default function RscPage() {
  logServer("page.tsx /rsc");
  const data = getServerTime("React Server Component (default)");

  return (
    <DemoPanel
      title="React Server Components"
      badge="RSC"
      badgeColor="purple"
      description="This is the App Router default — a Server Component. It runs on the server, can call async data sources directly, and ships no client JavaScript for itself. Refresh and the timestamp updates because the page is re-rendered on the server."
      codeHint={`// app/rsc/page.tsx — no 'use client' needed

export default function Page() {
  const data = getServerTime();
  return <div>{data.renderedAt}</div>;
}`}
    >
      <dl className="grid gap-3 text-sm">
        <div>
          <dt className="font-medium text-zinc-500">Server render time</dt>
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
        No useState, no useEffect, no &apos;use client&apos; — just server-side
        render.
      </p>
    </DemoPanel>
  );
}
