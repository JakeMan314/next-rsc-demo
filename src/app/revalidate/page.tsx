import { DemoPanel } from "@/components/DemoPanel";
import { RevalidateButton } from "@/components/RevalidateButton";
import { getCachedQuote } from "@/lib/cached-data";
import { logServer } from "@/lib/log";

export default async function RevalidatePage() {
  logServer("page.tsx /revalidate");
  const data = await getCachedQuote();

  return (
    <DemoPanel
      title="On-Demand Revalidation"
      badge="SSR + Client"
      badgeColor="blue"
      description="Data is fetched in a Server Component and cached with unstable_cache + a cache tag. A Client Component button calls a Server Action that runs updateTag() to bust the cache. Refresh the page — values stay the same. Click the button — fresh data without a full reload."
      codeHint={`// lib/cached-data.ts
export const getCachedQuote = unstable_cache(
  async () => getServerTime(),
  ['demo-quote'],
  { tags: ['demo-quote'] }
);

// app/revalidate/actions.ts
'use server';
import { updateTag } from 'next/cache';

export async function revalidateQuote() {
  updateTag('demo-quote');
}

// components/RevalidateButton.tsx
'use client';
// onClick → revalidateQuote() → router.refresh()`}
    >
      <dl className="grid gap-3 text-sm">
        <div>
          <dt className="font-medium text-zinc-500">Cached at</dt>
          <dd className="font-mono">{data.renderedAt}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500">Random value</dt>
          <dd className="font-mono">{data.random}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500">Cache tag</dt>
          <dd className="font-mono">demo-quote</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-500">Source</dt>
          <dd>{data.source}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <RevalidateButton />
        <p className="text-xs text-zinc-500">
          Hard refresh won&apos;t change values — only the button invalidates
          the tag.
        </p>
      </div>
    </DemoPanel>
  );
}
