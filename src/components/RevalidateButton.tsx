"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { revalidateQuote } from "@/app/revalidate/actions";
import { logClient } from "@/lib/log";

export function RevalidateButton() {
  logClient("RevalidateButton", "render");

  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        logClient("RevalidateButton", "click → server action");
        startTransition(async () => {
          await revalidateQuote();
          logClient("RevalidateButton", "router.refresh()");
          router.refresh();
        });
      }}
      className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
    >
      {isPending ? "Revalidating…" : "Revalidate cache"}
    </button>
  );
}
