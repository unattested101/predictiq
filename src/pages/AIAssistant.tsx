import { useState, useRef, useEffect } from 'react';
import { Send, User, Zap } from 'lucide-react';
import { AI_RESPONSES, SUGGESTED_PROMPTS, FALLBACK_RESPONSE } from '../data/aiResponses';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

function getResponse(query: string): string {
  const q = query.toLowerCase();
  for (const resp of AI_RESPONSES) {
    if (resp.keywords.some(kw => q.includes(kw))) {
      return resp.response;
    }
  }
  return FALLBACK_RESPONSE;
}

// Render markdown-lite (bold + tables + bullets)
function renderContent(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactElement[] = [];
  let inTable = false;
  let tableRows: string[][] = [];
  let tableIndex = 0;

  function flushTable() {
    if (tableRows.length >= 2) {
      const headers = tableRows[0];
      const bodyRows = tableRows.slice(2);
      elements.push(
        <div key={`table-${tableIndex++}`} className="overflow-x-auto my-2">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr>
                {headers.map((h, i) => (
                  <th key={i} className="text-left px-2 py-1.5 font-semibold"
                    style={{ color: '#94a3b8', borderBottom: '1px solid #334155' }}>
                    {h.trim()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row, ri) => (
                <tr key={ri} style={{ borderBottom: '1px solid #1e293b' }}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-2 py-1.5 text-white text-xs">{cell.trim()}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    tableRows = [];
    inTable = false;
  }

  function renderInline(txt: string) {
    const parts = txt.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((p, i) =>
      p.startsWith('**') && p.endsWith('**')
        ? <strong key={i} className="font-semibold text-white">{p.slice(2, -2)}</strong>
        : <span key={i}>{p}</span>
    );
  }

  lines.forEach((line, i) => {
    if (line.trim().startsWith('|')) {
      inTable = true;
      const cells = line.split('|').filter(c => c !== '');
      if (!line.includes('---')) tableRows.push(cells);
      else tableRows.push(cells);
    } else {
      if (inTable) flushTable();
      if (line.trim() === '') {
        elements.push(<div key={i} className="h-2" />);
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        elements.push(
          <li key={i} className="ml-4 text-xs my-0.5 list-disc" style={{ color: '#cbd5e1' }}>
            {renderInline(line.slice(2))}
          </li>
        );
      } else {
        elements.push(
          <p key={i} className="text-xs leading-relaxed" style={{ color: '#cbd5e1' }}>
            {renderInline(line)}
          </p>
        );
      }
    }
  });

  if (inTable) flushTable();
  return elements;
}

const INITIAL_MESSAGE: Message = {
  id: 'init',
  role: 'assistant',
  content: `Hello! I'm **PredictIQ**, your AI maintenance intelligence assistant for PTT PLC's operational fleet.

I have real-time awareness of all 12 assets across your 4 sites. Right now, there are **2 critical assets** requiring immediate attention.

Here are some things you can ask me:
- *"Which assets are most at risk?"*
- *"What's the status of GSP#4 Khanom?"*
- *"Show me all vibration anomalies"*
- *"When will K10-A fail?"*
- *"What are the open work orders?"*

How can I help you today?`,
  timestamp: new Date(),
};

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  function sendMessage(text: string) {
    const q = text.trim();
    if (!q) return;
    setInput('');

    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', content: q, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(q);
      const botMsg: Message = { id: `b-${Date.now()}`, role: 'assistant', content: response, timestamp: new Date() };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 600 + Math.random() * 400);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
  }

  return (
    <div className="flex flex-col h-full" style={{ height: 'calc(100vh - 60px)' }}>
      {/* Suggested prompts */}
      <div className="px-6 pt-4 pb-3 flex gap-2 flex-wrap" style={{ borderBottom: '1px solid #1e293b' }}>
        {SUGGESTED_PROMPTS.map(p => (
          <button key={p} onClick={() => sendMessage(p)}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors hover:text-white"
            style={{ background: '#1e293b', color: '#94a3b8', border: '1px solid #334155' }}>
            {p}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'ml-2' : 'mr-2'}`}
              style={{ background: msg.role === 'assistant' ? 'linear-gradient(135deg,#0ea5e9,#14b8a6)' : '#334155' }}>
              {msg.role === 'assistant' ? <Zap size={14} className="text-white" /> : <User size={14} style={{ color: '#94a3b8' }} />}
            </div>

            {/* Bubble */}
            <div className={`max-w-xl rounded-2xl px-4 py-3 ${msg.role === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
              style={{
                background: msg.role === 'user' ? '#1e3a5f' : '#0d1526',
                border: `1px solid ${msg.role === 'user' ? '#1e4a8f' : '#1e293b'}`,
              }}>
              {msg.role === 'assistant' ? (
                <div className="space-y-0.5">{renderContent(msg.content)}</div>
              ) : (
                <p className="text-sm text-white">{msg.content}</p>
              )}
              <p className="text-xs mt-2 text-right" style={{ color: '#475569' }}>
                {msg.timestamp.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg,#0ea5e9,#14b8a6)' }}>
              <Zap size={14} className="text-white" />
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1"
              style={{ background: '#0d1526', border: '1px solid #243347' }}>
              {[0, 1, 2].map(i => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
                  style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4" style={{ borderTop: '1px solid #1e293b' }}>
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask PredictIQ anything about your fleet…"
              rows={1}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
              style={{
                background: '#1e293b', border: '1px solid #334155',
                color: '#e2e8f0', maxHeight: '120px',
              }}
            />
          </div>
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || isTyping}
            className="w-10 h-10 rounded-xl flex items-center justify-center disabled:opacity-40 transition-all"
            style={{ background: input.trim() ? 'linear-gradient(135deg,#0ea5e9,#14b8a6)' : '#1e293b' }}>
            <Send size={16} className="text-white" />
          </button>
        </div>
        <p className="text-xs mt-2 text-center" style={{ color: '#334155' }}>
          PredictIQ AI · Powered by PTT Industrial Knowledge Graph · All insights derived from live sensor telemetry
        </p>
      </div>
    </div>
  );
}
