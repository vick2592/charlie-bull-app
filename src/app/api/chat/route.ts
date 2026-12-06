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

function unavailable(status: number | null) {
  return Response.json(
    { error: "Upstream chat service unavailable", status },
    { status: 502 },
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

  const chatPayload: ChatRequest = {
    message: payload.message,
    sessionId: payload.sessionId,
    history: payload.history,
  };
  const endpoint =
    process.env.CHARLIE_CHAT_API_URL || "https://charliebull.art/api/chat";

  let upstream: Response;
  try {
    upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://charliebull.art",
        Referer: "https://charliebull.art/",
      },
      body: JSON.stringify(chatPayload),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    console.error("Upstream chat network error.", {
      status: null,
      body: error instanceof Error ? error.message : String(error),
    });
    return unavailable(null);
  }

  let responseBody: string;
  try {
    responseBody = await upstream.text();
  } catch (error) {
    console.error("Could not read upstream chat response.", {
      status: upstream.status,
      body: error instanceof Error ? error.message : String(error),
    });
    return unavailable(upstream.status);
  }

  if (upstream.status !== 200) {
    console.error("Upstream chat returned a non-200 response.", {
      status: upstream.status,
      body: responseBody,
    });
    return unavailable(upstream.status);
  }

  let data: unknown;
  try {
    data = JSON.parse(responseBody);
  } catch (error) {
    console.error("Upstream chat returned invalid JSON.", {
      status: upstream.status,
      body: responseBody,
      error: error instanceof Error ? error.message : String(error),
    });
    return unavailable(upstream.status);
  }

  const responseData =
    typeof data === "object" && data !== null
      ? (data as Record<string, unknown>)
      : undefined;
  const message =
    responseData?.message ?? responseData?.reply ?? responseData?.response;
  if (typeof message !== "string") {
    console.error("Upstream chat response did not contain a message.", {
      status: upstream.status,
      body: responseBody,
    });
    return unavailable(upstream.status);
  }

  return Response.json({ message }, { status: 200 });
}
