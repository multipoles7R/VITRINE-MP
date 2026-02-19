'use client';

import { useState, useRef, useEffect } from 'react';
import { useSiteContent } from '@/hooks/use-site-content';
import type { SiteContentOverrides } from '@/hooks/use-site-content';

type Message = { role: 'user' | 'assistant'; content: string };

function deepMerge(target: Record<string, any>, source: Record<string, any>): Record<string, any> {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingPatch, setPendingPatch] = useState<Record<string, any> | null>(null);
  const { overrides, updateOverrides } = useSiteContent();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/editor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          currentOverrides: overrides,
        }),
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || data.error || 'Erreur de reponse';
      setMessages((prev) => [...prev, { role: 'assistant', content: text }]);

      const jsonMatch = text.match(/```json\s*([\s\S]*?)```/);
      if (jsonMatch) {
        try {
          setPendingPatch(JSON.parse(jsonMatch[1]));
        } catch {
          /* invalid JSON */
        }
      }
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Erreur de connexion' }]);
    } finally {
      setLoading(false);
    }
  };

  const applyPatch = () => {
    if (!pendingPatch) return;
    updateOverrides((prev) => deepMerge(prev, pendingPatch) as SiteContentOverrides);
    setPendingPatch(null);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#00AEEF] text-xl text-white shadow-lg shadow-[#00AEEF]/30 hover:scale-105 transition"
      >
        {open ? '\u2715' : '\uD83D\uDCAC'}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-[70] flex h-[480px] w-[380px] flex-col rounded-2xl border border-white/10 bg-[#0B1023] shadow-2xl">
          <div className="border-b border-white/10 px-4 py-3">
            <p className="text-sm font-semibold text-white">Assistant Editeur</p>
            <p className="text-xs text-white/50">Demandez des modifications en langage naturel</p>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <p className="text-xs text-white/30 text-center mt-8">
                Ex: &quot;Change le titre hero en PACKAGING PREMIUM&quot;
              </p>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`text-sm ${msg.role === 'user' ? 'text-right' : ''}`}>
                <span
                  className={`inline-block max-w-[85%] rounded-xl px-3 py-2 ${
                    msg.role === 'user'
                      ? 'bg-[#00AEEF] text-white'
                      : 'bg-white/10 text-white/90'
                  }`}
                >
                  {msg.content.replace(/```json[\s\S]*?```/g, '[patch JSON]')}
                </span>
              </div>
            ))}
            {loading && (
              <p className="text-xs text-white/40 animate-pulse">Reflexion...</p>
            )}
          </div>

          {pendingPatch && (
            <div className="border-t border-white/10 px-4 py-2 flex gap-2">
              <button
                onClick={applyPatch}
                className="flex-1 rounded bg-emerald-600 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition"
              >
                Appliquer
              </button>
              <button
                onClick={() => setPendingPatch(null)}
                className="flex-1 rounded bg-white/10 py-1.5 text-xs text-white hover:bg-white/20 transition"
              >
                Annuler
              </button>
            </div>
          )}

          <div className="border-t border-white/10 p-3">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ex: change le titre hero en..."
                className="flex-1 rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#00AEEF]/50"
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                className="rounded-lg bg-[#00AEEF] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 hover:bg-[#00AEEF]/80 transition"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
