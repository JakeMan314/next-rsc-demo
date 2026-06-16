"use client";

import { useEffect, useState } from "react";
import { logClient } from "@/lib/log";

type TimePayload = {
  renderedAt: string;
  random: number;
  source: string;
};

export function CsrDemo() {
  logClient("CsrDemo", "render");

  const [data, setData] = useState<TimePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [mountedAt, setMountedAt] = useState<string | null>(null);

  useEffect(() => {
    logClient("CsrDemo", "useEffect mount → fetch /api/time");
    setMountedAt(new Date().toISOString());

    fetch("/api/time")
      .then((res) => res.json())
      .then((json: TimePayload) => {
        logClient("CsrDemo", "fetch resolved");
        setData(json);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-sm text-zinc-500">Fetching on the client…</p>;
  }

  return (
    <dl className="grid gap-3 text-sm">
      <div>
        <dt className="font-medium text-zinc-500">Component mounted at</dt>
        <dd className="font-mono">{mountedAt}</dd>
      </div>
      <div>
        <dt className="font-medium text-zinc-500">Data fetched at</dt>
        <dd className="font-mono">{data?.renderedAt}</dd>
      </div>
      <div>
        <dt className="font-medium text-zinc-500">Random value</dt>
        <dd className="font-mono">{data?.random}</dd>
      </div>
      <div>
        <dt className="font-medium text-zinc-500">Source</dt>
        <dd>{data?.source}</dd>
      </div>
    </dl>
  );
}
