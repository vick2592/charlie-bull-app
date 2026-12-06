type ChatRequest = {
  message: string;
  sessionId: string;
  history: Array<{ role: "user" | "assistant"; content: string }>;
};

function isChatRequest(value: unknown): value is ChatRequest {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.message === "string" &&
    candidate.message.trim().length > 0 &&
    typeof candidate.sessionId === "string" &&
    Array.isArray(candidate.history) &&
    candidate.history.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        ((item as Record<string, unknown>).role === "user" ||
          (item as Record<string, unknown>).role === "assistant") &&
        typeof (item as Record<string, unknown>).content === "string",
    )
  );
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isChatRequest(payload)) {
    return Response.json(
      { error: "Provide a message, sessionId, and valid chat history." },
      { status: 400 },
    );
  }

  const endpoint =
    process.env.CHARLIE_CHAT_API_URL || "https://charliebull.art/api/chat";
  let upstream: Response;
  try {
    upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    console.error("Charlie chat upstream request failed.", error);
    return Response.json({
      reply:
        "Ruff, I can’t reach my chat server right now. Please try again in a moment, or explore the bridge and liquidity pages while I get back online.",
      fallback: true,
    });
  }

  const responseBody = await upstream.text();
  if (!upstream.ok) {
    console.error("Charlie chat upstream returned a non-success status.", upstream.status);
    return Response.json(
      { error: "Charlie’s chat service is temporarily unavailable." },
      { status: 502 },
    );
  }

  return new Response(responseBody, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "application/json",
      "Cache-Control": "no-store",
    },
  });
}
