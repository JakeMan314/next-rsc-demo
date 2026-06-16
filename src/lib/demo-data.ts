export type TimePayload = {
  renderedAt: string;
  random: number;
  source: string;
};

export function getServerTime(source: string): TimePayload {
  return {
    renderedAt: new Date().toISOString(),
    random: Math.floor(Math.random() * 1000),
    source,
  };
}

export async function fetchServerTime(
  source: string,
  _init?: RequestInit,
): Promise<TimePayload> {
  // Simulates an async server fetch — swap in a real DB/API call in production.
  await new Promise((resolve) => setTimeout(resolve, 50));
  return getServerTime(source);
}
