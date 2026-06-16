import { unstable_cache } from "next/cache";
import { getServerTime } from "./demo-data";
import { logServer } from "./log";

export const DEMO_QUOTE_TAG = "demo-quote";

export const getCachedQuote = unstable_cache(
  async () => {
    logServer("getCachedQuote()", "unstable_cache callback");
    return getServerTime("Cached data (tag: demo-quote)");
  },
  ["demo-quote"],
  { revalidate: 3600, tags: [DEMO_QUOTE_TAG] },
);
