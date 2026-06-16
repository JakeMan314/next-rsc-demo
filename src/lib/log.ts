/** Logs to the terminal — use in Server Components, Server Actions, Route Handlers. */
export function logServer(scope: string, detail?: string) {
  const suffix = detail ? ` — ${detail}` : "";
  console.log(`[SERVER] ${scope}${suffix}`);
}

/** Logs to the browser DevTools — use in Client Components only. */
export function logClient(scope: string, detail?: string) {
  const suffix = detail ? ` — ${detail}` : "";
  console.log(`[CLIENT] ${scope}${suffix}`);
}
