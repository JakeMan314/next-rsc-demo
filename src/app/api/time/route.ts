import { NextResponse } from "next/server";
import { logServer } from "@/lib/log";

export async function GET() {
  logServer("GET /api/time");
  return NextResponse.json({
    renderedAt: new Date().toISOString(),
    random: Math.floor(Math.random() * 1000),
    source: "API route (client fetch)",
  });
}
