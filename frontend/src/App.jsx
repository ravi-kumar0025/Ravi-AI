
import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const API = "http://localhost:8000";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [conversationId, setConversationId] = useState(
    () => localStorage.getItem("ravi_ai_conversation")
  );

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    async function loadHistory() {
      if (!conversationId) {
        setMessages([]);
        return;
      }

      try {
        const response = await fetch(
          `${API}/history/${conversationId}`
        );

        if (!response.ok) throw new Error("History unavailable");

        const data = await response.json();
        setMessages(data.messages || []);
      } catch (error) {
        console.error(error);
        setMessages([]);
      }
    }

    loadHistory();
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage() {
    const message = input.trim();

    if (!message || loading) return;

    setMessages(prev => [
      ...prev,
      { role: "user", content: message }
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message,
          conversation_id: conversationId
        })
      });

      if (!response.ok) throw new Error("Request failed");

      const data = await response.json();

      if (!conversationId) {
        setConversationId(data.conversation_id);
        localStorage.setItem(
          "ravi_ai_conversation",
          data.conversation_id
        );
      }

      setMessages(prev => [
        ...prev,
        { role: "assistant", content: data.response }
      ]);
    } catch (error) {
      console.error(error);

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to connect to Ravi AI. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function newChat() {
    localStorage.removeItem("ravi_ai_conversation");
    setConversationId(null);
    setMessages([]);
    setInput("");
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#0b0e14] text-gray-100">

      {/* Header */}
      <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5 md:px-10">

        <div className="flex items-center gap-3">
          <img
            src="/img.png"
            alt="Ravi Kumar"
            className="h-10 w-10 rounded-full border border-white/10 object-cover"
          />

          <div>
            <h1 className="text-sm font-semibold tracking-wide">
              Ravi AI
            </h1>
            <p className="text-xs text-gray-500">
              Personal AI Assistant
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-2 text-xs text-gray-400 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Online
          </span>

          <button
            onClick={newChat}
            className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:bg-white/[0.06] hover:text-white"
          >
            + New chat
          </button>
        </div>
      </header>

      {/* Chat area */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-5 py-8 md:px-8">

          {/* Welcome */}
          {messages.length === 0 && (
            <div className="my-auto flex flex-col items-center justify-center py-12 text-center">

              <div className="mb-6 rounded-full p-1 ring-1 ring-blue-400/30">
                <img
                  src="/img.png"
                  alt="Ravi Kumar"
                  className="h-24 w-24 rounded-full object-cover"
                />
              </div>

              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
                Your personal AI guide
              </p>

              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Hey, I'm <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Ravi AI.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-gray-500">
                Curious about my projects, technical skills,
                or experience? Feel free to ask me anything.
              </p>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-7">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
              >
                {msg.role === "assistant" && (
                  <img
                    src="/img.png"
                    alt="Ravi"
                    className="mt-1 h-8 w-8 shrink-0 rounded-full object-cover"
                  />
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${msg.role === "user"
                      ? "rounded-br-sm bg-blue-600 text-white"
                      : "rounded-bl-sm border border-white/[0.07] bg-[#171c26] text-gray-200"
                    }`}
                >
                  {msg.role === "assistant" ? (
                    <div className="prose prose-invert prose-sm max-w-none prose-p:my-2 prose-headings:mb-2 prose-headings:mt-4 prose-pre:bg-[#0b0e14] prose-code:text-blue-300">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3">
                <img
                  src="/img.png"
                  alt="Ravi"
                  className="h-8 w-8 rounded-full object-cover"
                />
                <div className="flex gap-1.5 rounded-xl bg-[#171c26] px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:300ms]" />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>
      </main>

      {/* Input */}
      <footer className="shrink-0 border-t border-white/[0.06] bg-[#0b0e14] px-4 pb-5 pt-4">
        <div className="mx-auto max-w-3xl">

          <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-[#171c26] p-2 transition focus-within:border-blue-500/50">

            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              rows={1}
              placeholder="Message Ravi AI..."
              className="max-h-32 min-h-[42px] flex-1 resize-none bg-transparent px-3 py-3 text-sm text-gray-200 outline-none placeholder:text-gray-600"
            />

            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Send message"
            >
              ↑
            </button>
          </div>

          <p className="mt-3 text-center text-[10px] text-gray-600">
            Powered by Ollama · Qwen · Mem0
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;
