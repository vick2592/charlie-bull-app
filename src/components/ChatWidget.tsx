"use client";

import {
  Maximize2,
  MessageCircle,
  Minimize2,
  Send,
  Settings,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const STORAGE_KEY = "charlie-chat-messages";
const SESSION_KEY = "charlie-chat-session";
const starterQuestions = [
  "What is $CHAR?",
  "How does the bridge work?",
  "What is Charlie Bull?",
];

function playChime() {
  const context = new window.AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = 660;
  gain.gain.setValueAtTime(0.08, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.18);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.18);
  oscillator.onended = () => void context.close();
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [persistence, setPersistence] = useState(true);
  const [sound, setSound] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobile, setMobile] = useState(false);
  const [viewport, setViewport] = useState<{ top: number; height: number }>();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const storedTheme = localStorage.getItem("theme");
      setTheme(storedTheme === "light" ? "light" : "dark");
      setSound(localStorage.getItem("charlie-chat-sound") === "true");
      setPersistence(localStorage.getItem("charlie-chat-persistence") !== "false");
      const storedMessages = localStorage.getItem(STORAGE_KEY);
      if (storedMessages) {
        try {
          const parsed: unknown = JSON.parse(storedMessages);
          if (
            Array.isArray(parsed) &&
            parsed.every(
              (message) =>
                message &&
                (message.role === "user" || message.role === "assistant") &&
                typeof message.content === "string",
            )
          ) {
            setMessages(parsed as Message[]);
          }
        } catch {
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    });
    const onThemeChange = (event: Event) => {
      const nextTheme = (event as CustomEvent<string>).detail;
      if (nextTheme === "dark" || nextTheme === "light") setTheme(nextTheme);
    };
    window.addEventListener("charlie:themeChange", onThemeChange);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("charlie:themeChange", onThemeChange);
    };
  }, []);

  useEffect(() => {
    if (persistence) localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages, persistence]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  useEffect(() => {
    if (!open) return;
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => {
      setMobile(mediaQuery.matches);
      if (mediaQuery.matches && window.visualViewport) {
        setViewport({
          top: window.visualViewport.offsetTop,
          height: window.visualViewport.height,
        });
      } else {
        setViewport(undefined);
      }
    };
    updateViewport();
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("scroll", updateViewport);
    mediaQuery.addEventListener("change", updateViewport);
    return () => {
      window.visualViewport?.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("scroll", updateViewport);
      mediaQuery.removeEventListener("change", updateViewport);
    };
  }, [open]);

  const sendMessage = async (event?: FormEvent, preset?: string) => {
    event?.preventDefault();
    const content = (preset ?? input).trim();
    if (!content || sending) return;
    const nextMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setSending(true);
    setSendError("");

    try {
      let sessionId = persistence ? localStorage.getItem(SESSION_KEY) : null;
      if (!sessionId) {
        sessionId = crypto.randomUUID();
        if (persistence) localStorage.setItem(SESSION_KEY, sessionId);
      }
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content, sessionId, history: messages }),
      });
      const data: unknown = await response.json();
      const responseData =
        typeof data === "object" && data !== null
          ? (data as Record<string, unknown>)
          : undefined;
      if (!response.ok) {
        const errorMessage =
          typeof responseData?.error === "string"
            ? responseData.error
            : `Chat service unavailable (HTTP ${response.status}).`;
        throw new Error(errorMessage);
      }
      const reply =
        responseData
          ? [responseData.message, responseData.reply, responseData.response].find(
              (value): value is string =>
                typeof value === "string" && value.trim().length > 0,
            )
          : undefined;
      if (!reply) throw new Error("Chat service returned an invalid response.");
      setMessages((current) => [...current, { role: "assistant", content: reply }]);
      if (sound) playChime();
    } catch (error) {
      setSendError(
        error instanceof Error ? error.message : "Unable to reach the chat service.",
      );
    } finally {
      setSending(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const setSoundPreference = (enabled: boolean) => {
    setSound(enabled);
    localStorage.setItem("charlie-chat-sound", String(enabled));
  };

  const setPersistencePreference = (enabled: boolean) => {
    setPersistence(enabled);
    localStorage.setItem("charlie-chat-persistence", String(enabled));
    if (!enabled) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(SESSION_KEY);
    }
  };

  return (
    <>
      {open && (
        <section
          aria-label="Charlie Bull AI chat"
          className={`chat-pop fixed z-50 flex flex-col overflow-hidden border border-brand-border bg-surface shadow-2xl ${
            mobile
              ? "inset-x-0 rounded-none"
              : fullscreen
                ? "inset-4 rounded-3xl"
                : "bottom-20 right-4 h-[560px] w-96 max-w-[calc(100vw-2rem)] rounded-3xl"
          }`}
          style={
            mobile && viewport
              ? { top: `${viewport.top}px`, height: `${viewport.height}px` }
              : undefined
          }
        >
          <header className="flex shrink-0 items-center justify-between border-b border-brand-border bg-surface-raised px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-brand-accent/30 p-1.5">
                <img
                  src="/charlie-bull.png"
                  alt="Charlie Bull"
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-foreground">Charlie Bull</h2>
                <p className="text-[11px] text-muted">Your friendly $CHAR guide</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {!mobile && (
                <button
                  type="button"
                  aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  onClick={() => setFullscreen((value) => !value)}
                  className="rounded-lg p-2 text-muted hover:bg-surface hover:text-foreground"
                >
                  {fullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
                </button>
              )}
              <button
                type="button"
                aria-label="Chat settings"
                onClick={() => setSettingsOpen((value) => !value)}
                className="rounded-lg p-2 text-muted hover:bg-surface hover:text-foreground"
              >
                <Settings size={17} />
              </button>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-muted hover:bg-surface hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>
          </header>

          {settingsOpen ? (
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Response sound</p>
                  <p className="mt-1 text-xs text-muted">Play a chime when Charlie replies.</p>
                </div>
                <button
                  type="button"
                  aria-label={`${sound ? "Disable" : "Enable"} response sound`}
                  onClick={() => setSoundPreference(!sound)}
                  className="rounded-lg border border-brand-border bg-surface-raised p-2 text-brand-accent"
                >
                  {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Save chat history</p>
                  <p className="mt-1 text-xs text-muted">Keep messages in this browser.</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={persistence}
                  onClick={() => setPersistencePreference(!persistence)}
                  className={`h-6 w-11 rounded-full p-0.5 transition ${
                    persistence ? "bg-brand-accent" : "bg-muted/40"
                  }`}
                >
                  <span
                    className={`block size-5 rounded-full bg-white transition-transform ${
                      persistence ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Theme</p>
                  <p className="mt-1 text-xs text-muted">Synced with the site theme.</p>
                </div>
                <span className="rounded-full border border-brand-border px-3 py-1 text-xs capitalize text-brand-secondary">
                  {theme}
                </span>
              </div>
              <button
                type="button"
                onClick={clearChat}
                className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm text-foreground transition hover:bg-surface-raised"
              >
                Clear chat
              </button>
            </div>
          ) : (
            <>
              <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.length === 0 ? (
                  <div className="flex h-full flex-col justify-end">
                    <div className="mb-5 rounded-2xl rounded-bl-sm border border-brand-border bg-surface-raised p-3.5 text-sm leading-6 text-foreground">
                      Hey there! I’m Charlie. Ask me anything about the $CHAR ecosystem.
                    </div>
                    <p className="mb-2 text-[11px] font-medium text-muted">Quick asks</p>
                    <div className="flex flex-wrap gap-2">
                      {starterQuestions.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => void sendMessage(undefined, question)}
                          className="rounded-full border border-brand-border bg-surface px-3 py-2 text-left text-xs text-brand-secondary transition hover:border-brand-accent/50 hover:text-brand-accent"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((message, index) => (
                    <div
                      key={`${index}-${message.role}`}
                      className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${
                        message.role === "user"
                          ? "ml-auto rounded-br-sm bg-brand-primary-deep text-foreground"
                          : "rounded-bl-sm border border-brand-border bg-surface-raised text-foreground"
                      }`}
                    >
                      {message.content}
                    </div>
                  ))
                )}
                {sending && (
                  <p className="text-xs text-muted" role="status">
                    Charlie is thinking...
                  </p>
                )}
                {sendError && (
                  <p
                    className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-3 text-xs leading-5 text-rose-500"
                    role="alert"
                  >
                    {sendError}
                  </p>
                )}
              </div>
              <form
                onSubmit={(event) => void sendMessage(event)}
                className="flex shrink-0 items-center gap-2 border-t border-brand-border p-3"
              >
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  aria-label="Message Charlie"
                  placeholder="Ask Charlie anything..."
                  className="h-11 min-w-0 flex-1 rounded-xl border border-brand-border bg-surface-field px-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-brand-accent"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || sending}
                  aria-label="Send message"
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-surface-field transition hover:bg-brand-accent-soft disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={17} />
                </button>
              </form>
            </>
          )}
        </section>
      )}
      <button
        type="button"
        aria-label={open ? "Close Charlie chat" : "Chat with Charlie"}
        onClick={() => setOpen((value) => !value)}
        className="fixed bottom-[4.75rem] right-4 z-40 flex size-12 items-center justify-center rounded-full border border-brand-accent/40 bg-brand-accent text-surface-field shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent md:bottom-20"
      >
        {open ? <X size={21} /> : <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />}
      </button>
    </>
  );
}
