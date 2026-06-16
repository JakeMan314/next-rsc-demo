import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    renderedAt: new Date().toISOString(),
    random: Math.floor(Math.random() * 1000),
    source: "API route (client fetch)",
  });
}
