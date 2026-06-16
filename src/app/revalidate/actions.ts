"use server";

import { updateTag } from "next/cache";
import { DEMO_QUOTE_TAG } from "@/lib/cached-data";
import { logServer } from "@/lib/log";

export async function revalidateQuote() {
  logServer("revalidateQuote()", `updateTag('${DEMO_QUOTE_TAG}')`);
  updateTag(DEMO_QUOTE_TAG);
}
