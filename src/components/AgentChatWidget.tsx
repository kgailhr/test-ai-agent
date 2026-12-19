import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowUp, MessageSquare, RotateCcw, X } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  text: string;
  time: string;
  isError?: boolean;
}

const STARTER_PROMPTS = [
  'What can you help me with?',
  'Explain what an AI agent is',
  'How do you connect with tools?',
] as const;

function createSessionId(): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `web-${Date.now().toString(36)}-${random}`;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function extractReplyText(payload: unknown, depth = 0): string {
  if (depth > 5 || payload == null) {
    return '';
  }

  if (typeof payload === 'string') {
    return payload.trim();
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const extracted = extractReplyText(item, depth + 1);
      if (extracted) {
        return extracted;
      }
    }
    return '';
  }

  if (typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const preferredKeys = [
      'reply',
      'output',
      'text',
      'response',
      'message',
      'answer',
      'content',
      'data',
    ];
    for (const key of preferredKeys) {
      if (key in record) {
        const extracted = extractReplyText(record[key], depth + 1);
        if (extracted) {
          return extracted;
        }
      }
    }
  }

  return '';
}

export default function AgentChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [webhookHost, setWebhookHost] = useState<string>('kgailhr001.khalisgroup.com');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    inputRef.current?.focus();

    let cancelled = false;
    fetch('/api/n8n/health')
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          return null;
        }
        return res.json();
      })
      .then((data: { configured?: boolean; host?: string } | null) => {
        if (!cancelled && data?.configured && data.host) {
          setWebhookHost(data.host);
        }
      })
      .catch(() => {
        // Static hosts like Netlify fall back to the default display host
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isSending, isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) {
      return;
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: trimmed,
      time: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLastFailedText(null);
    setIsSending(true);

    try {
      const response = await fetch('/api/n8n/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9, */*;q=0.8',
        },
        body: JSON.stringify({
          chatInput: trimmed,
          message: trimmed,
          sessionId,
          timestamp: new Date().toISOString(),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const rawBody = await response.text();

      if (!response.ok) {
        let errorText =
          'Unable to reach the n8n agent right now. Please confirm the workflow is active and try again.';
        if (rawBody.trim() && contentType.includes('application/json')) {
          try {
            const parsedError = JSON.parse(rawBody) as { error?: string };
            errorText = parsedError.error || extractReplyText(parsedError) || errorText;
          } catch {
            // Keep default concise error message
          }
        }
        setLastFailedText(trimmed);
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'agent',
            text: errorText,
            time: formatTime(new Date()),
            isError: true,
          },
        ]);
        return;
      }

      if (contentType.includes('text/html') && rawBody.includes('<div id="root">')) {
        setLastFailedText(trimmed);
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'agent',
            text: 'The chat endpoint returned the website page instead of the n8n webhook. Please deploy the built dist folder with its _redirects file.',
            time: formatTime(new Date()),
            isError: true,
          },
        ]);
        return;
      }

      let replyText = '';
      if (rawBody.trim()) {
        if (contentType.includes('application/json')) {
          try {
            replyText = extractReplyText(JSON.parse(rawBody));
          } catch {
            replyText = rawBody.trim();
          }
        } else {
          try {
            replyText = extractReplyText(JSON.parse(rawBody)) || rawBody.trim();
          } catch {
            replyText = rawBody.trim();
          }
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `agent-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'agent',
          text:
            replyText ||
            'Your message was received by the n8n workflow, but no reply text was returned. Check that your workflow includes a Respond to Webhook node.',
          time: formatTime(new Date()),
        },
      ]);
    } catch {
      setLastFailedText(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'agent',
          text: 'Network error while connecting to the n8n webhook. Please try again.',
          time: formatTime(new Date()),
          isError: true,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleComposerKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
    setLastFailedText(null);
    setSessionId(createSessionId());
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <section
          role="dialog"
          aria-label="AI Agent Chat"
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[min(580px,calc(100vh-6.5rem))] bg-surface border border-rule rounded-lg shadow-[0_18px_50px_-18px_rgba(20,23,31,0.28)] flex flex-col overflow-hidden step-fade-in"
        >
          <header className="px-5 py-4 bg-canvas border-b border-rule flex items-center justify-between gap-4 shrink-0">
            <div className="min-w-0">
              <h2 className="font-display text-lg font-medium tracking-tight text-ink leading-tight">
                AI Agent
              </h2>
              <p className="text-xs text-ink-muted truncate mt-0.5">
                n8n webhook · {webhookHost}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Start new conversation"
                  title="New chat"
                  className="inline-flex items-center justify-center w-9 h-9 text-ink-secondary hover:text-ink hover:bg-surface-muted rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Agent chat"
                className="inline-flex items-center justify-center w-9 h-9 text-ink-secondary hover:text-ink hover:bg-surface-muted rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          <div
            className="flex-1 overflow-y-auto px-5 py-5 space-y-4 bg-surface"
            aria-live="polite"
          >
            {messages.length === 0 ? (
              <div className="h-full flex flex-col justify-between py-2">
                <div>
                  <p className="font-display text-xl text-ink leading-snug">
                    Chat directly with your n8n AI agent
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    Send any message below. Prompts are forwarded straight to your connected n8n
                    webhook workflow and replies appear here.
                  </p>
                </div>

                <div className="pt-6">
                  <p className="text-xs font-medium text-ink-muted mb-2.5">Try asking</p>
                  <div className="flex flex-col gap-2">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="w-full text-left px-3.5 py-2.5 text-sm text-ink bg-canvas hover:bg-surface-muted border border-rule rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] px-3.5 py-2.5 rounded-md text-sm leading-relaxed whitespace-pre-wrap break-words ${
                          isUser
                            ? 'bg-cobalt-tint text-ink'
                            : msg.isError
                              ? 'bg-canvas border border-red-300 text-red-900'
                              : 'bg-canvas border border-rule text-ink'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="mt-1 px-0.5 font-mono text-[10px] text-ink-muted tabular-nums">
                        {isUser ? 'You' : msg.isError ? 'Notice' : 'Agent'} · {msg.time}
                      </span>
                    </div>
                  );
                })}

                {isSending && (
                  <div className="flex flex-col items-start">
                    <div className="px-3.5 py-2.5 rounded-md bg-canvas border border-rule text-sm text-ink-muted">
                      Waiting for n8n response…
                    </div>
                  </div>
                )}

                {!isSending && lastFailedText && (
                  <div className="flex justify-start">
                    <button
                      type="button"
                      onClick={() => void sendMessage(lastFailedText)}
                      className="text-xs font-medium text-cobalt hover:text-cobalt-hover underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-sm"
                    >
                      Retry last message
                    </button>
                  </div>
                )}
              </>
            )}
            <div ref={listEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="px-4 py-3 bg-canvas border-t border-rule flex items-end gap-2.5 shrink-0"
          >
            <label htmlFor="ai-agent-message-input" className="sr-only">
              Message the AI agent
            </label>
            <textarea
              ref={inputRef}
              id="ai-agent-message-input"
              rows={1}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleComposerKeyDown}
              placeholder="Write a message..."
              maxLength={4000}
              disabled={isSending}
              className="flex-1 resize-none max-h-28 min-h-[40px] px-3 py-2 text-sm text-ink placeholder:text-ink-muted bg-surface border border-rule rounded-md focus:outline-none focus:border-cobalt focus:ring-1 focus:ring-cobalt disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-md bg-cobalt hover:bg-cobalt-hover text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close AI Agent chat' : 'Open AI Agent chat'}
        className="inline-flex items-center gap-2.5 px-5 py-2.5 min-h-[44px] rounded-md bg-cobalt hover:bg-cobalt-hover text-white text-sm font-medium shadow-[0_10px_28px_-10px_rgba(27,63,139,0.55)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>AI Agent</span>
          </>
        )}
      </button>
    </div>
  );
}
