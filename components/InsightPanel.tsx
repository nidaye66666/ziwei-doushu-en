'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ZiweiChart, Palace } from '@/lib/ziwei/types';
import type { TimeView } from './TimeNav';
import { tTerm, tPalace, SIHUA_SHORT } from './i18n';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  hidden?: boolean;
}

interface SelectedSiHua {
  starName: string;
  siHua: string;
  view: TimeView;
}

interface InsightPanelProps {
  chart: ZiweiChart;
  selectedPalace?: Palace | null;
  selectedSiHua?: SelectedSiHua | null;
}

const TOPICS = [
  { key: 'overview',     label: 'Destiny' },
  { key: 'love',        label: 'Love' },
  { key: 'career',      label: 'Career' },
  { key: 'wealth',      label: 'Wealth' },
  { key: 'health',      label: 'Health' },
  { key: 'personality', label: 'Personality' },
] as const;

const TOPIC_PROMPTS: Record<string, string> = {
  overview: `Generate a destiny overview in the following structure:

**【Destiny Type】**
Summarize the chart’s core pattern and the native’s temperament in one sentence.

**【Major Star Reading】**
Core traits of the Fate Palace major stars, quoting Master Ni Haixia.

**【Three Directions and Four Oppositions】**
Analysis of the Wealth, Career and Travel Palaces and the overall pattern.

**【Current Decade Fortune】**
The direction of the current decade and the matters most worth watching.

**【Strengths and Cautions】**
The chart’s innate strengths and the risks or lessons to watch.`,

  love: `Analyze love and marriage fortune in depth in the following structure:

**【Love Pattern】**
Characterize the love destiny in one sentence.

**【Spouse Palace Analysis】**
Spouse Palace major stars, Four Transformations and the specific reading in the Ni Haixia system.

**【Three-Direction Interaction】**
How related palaces affect love.

**【Love Fortune in the Current Decade】**
The love trend and key points in the next ten years.

**【Practical Advice】**
Concrete, actionable advice.`,

  career: `Analyze career fortune in depth in the following structure:

**【Career Pattern】**
Characterize career destiny in one sentence: employment or entrepreneurship.

**【Career Palace Analysis】**
Career Palace major stars, Four Transformations and Master Ni’s judgment on this configuration.

**【Wealth Palace Interaction】**
The relation between wealth and career, and the sources of income.

**【Career Fortune in the Current Decade】**
The career trend in the next ten years.

**【Practical Advice】**
Suitable directions, industries and strategies.`,

  wealth: `Analyze wealth fortune in depth in the following structure:

**【Wealth Pattern】**
Characterize the wealth pattern in one sentence: active or passive wealth.

**【Wealth Palace Analysis】**
Wealth Palace major stars, Four Transformations, sources and flow of wealth.

**【Property Palace (Treasury)】**
Analysis of savings ability and property fortune.

**【Wealth Fortune in the Current Decade】**
The wealth trend and points to watch.

**【Financial Advice】**
Concrete financial advice.`,

  health: `Analyze health fortune in the following structure:

**【Health Palace Major Stars】**
Health Palace stars and their health meanings.

**【Main Risks】**
Analyzing main health risks and organs to watch, using Ni Haixia’s Zi Wu Liu Zhu theory.

**【Health Trend by Decade】**
Current health trend and key periods.

**【Preventive Advice】**
Concrete precautions and wellness directions.`,

  personality: `Analyze personality traits in depth in the following structure:

**【Personality from Fate Palace Stars】**
Core personality traits of the Fate Palace stars, quoting Master Ni.

**【Personality from the Three Directions】**
How the Wealth, Career and Travel Palaces shape personality — a full picture.

**【Relationship Patterns】**
How you interact with others and your social style.

**【Strengths and Life Lessons】**
Innate strengths and the life lessons you need to face.`,
};

const PALACE_ROLES: Record<string, string> = {
  'Fate Palace':   'Self, personality, innate pattern',
  'Siblings Palace': 'Sibling relations, partners',
  'Spouse Palace': 'Love relations, marital state',
  'Children Palace': 'Children, subordinates',
  'Wealth Palace': 'Sources of wealth, income',
  'Health Palace': 'Physical health, accidents',
  'Travel Palace': 'Opportunities abroad, social pattern',
  'Friends Palace': 'Friends, patrons, rivals',
  'Career Palace': 'Career achievement, social status',
  'Property Palace': 'Real estate, home environment',
  'Fortune Palace': 'Mental enjoyment, inner blessing',
  'Parents Palace': 'Parents, documents and contracts',
};

/** Render AI markdown: **【Title】** → gold header, **bold** → strong */
function AiContent({ text, streaming }: { text: string; streaming?: boolean }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-0.5">
      {lines.map((line, i) => {
        const sectionMatch = line.match(/^\*\*【(.+?)】\*\*$/);
        if (sectionMatch) {
          return (
            <div key={i} className="pt-3 pb-0.5 first:pt-0">
              <span className="text-[11px] font-semibold tracking-wide" style={{ color: 'var(--t-gold)' }}>
                【{sectionMatch[1]}】
              </span>
            </div>
          );
        }
        if (line.trim() === '') return <div key={i} className="h-1" />;
        const parts = line.split(/\*\*(.+?)\*\*/);
        return (
          <div key={i} className="text-[11px] leading-relaxed" style={{ color: 'var(--t-text2)' }}>
            {parts.map((part, j) =>
              j % 2 === 0
                ? part
                : <strong key={j} className="font-medium" style={{ color: 'var(--t-text)' }}>{part}</strong>
            )}
          </div>
        );
      })}
      {streaming && (
        <span
          className="inline-block w-1.5 h-3 ml-0.5 animate-pulse rounded-sm align-middle"
          style={{ background: 'var(--t-gold)', opacity: 0.6 }}
        />
      )}
    </div>
  );
}

export default function InsightPanel({ chart, selectedPalace, selectedSiHua }: InsightPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  // The open-source edition ships no AI backend and GitHub Pages is static,
  // so the panel shows a graceful "Coming Soon" notice instead of calling a
  // nonexistent /api/interpret endpoint. Set to false when a backend exists.
  const [comingSoon, setComingSoon] = useState(true);
  const comingSoonRef = useRef(true);
  const [activeTopic, setActiveTopic] = useState<string>('overview');
  const messagesRef = useRef<Message[]>([]); 7
  const loadingRef = useRef(false);
  const autoLoaded = useRef(false);
  const lastPalaceBranch = useRef<number | undefined>(undefined);
  const lastSiHuaKey = useRef<string | undefined>(undefined);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesRef.current = messages; }, [messages]);
  useEffect(() => { loadingRef.current = loading; }, [loading]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (autoLoaded.current) return;
    autoLoaded.current = true;
    sendMessage(TOPIC_PROMPTS.overview, true);
  }, []); 11

  useEffect(() => {
    if (!selectedPalace || selectedPalace.branch === lastPalaceBranch.current) return;
    lastPalaceBranch.current = selectedPalace.branch;

    const majorStars = selectedPalace.stars.filter(s => s.type === 'major');
    const starDesc = majorStars.length > 0
      ? majorStars.map(s => `${tTerm(s.name)}${s.siHua ? ' Hua ' + SIHUA_SHORT[s.siHua] : ''}`).join('、')
      : 'Empty Palace (borrowing from the opposite palace)';
    const role = PALACE_ROLES[tPalace(selectedPalace.name)] ?? '';

    const prompt = `Please analyze in detail [${selectedPalace.name}](governing: ${role}), with major stars ${starDesc}), in the following structure:

**【Palace Type】**
${selectedPalace.name}Its meaning in the chart and an overall judgment of this star configuration.

**【Major Star Reading】**
The Ni Haixia system reading of the major star in this palace, citing specific views.

**【Three Directions and Four Oppositions Interaction】**
How the Three Directions and Four Oppositions affect this palace.

**【Practical Advice】**
Concrete advice based on this palace.`;

    sendMessage(prompt, true);
  }, [selectedPalace]); 13

  useEffect(() => {
    if (!selectedSiHua) return;
    const key = `${selectedSiHua.starName}-${selectedSiHua.siHua}-${selectedSiHua.view}`;
    if (key === lastSiHuaKey.current) return;
    lastSiHuaKey.current = key;

    const palaceOfStar = chart.palaces.find(p =>
      p.stars.some(s => s.name === selectedSiHua.starName)
    );
    const palaceName = tPalace(palaceOfStar?.name) || 'Unknown Palace';
    const viewLabel = selectedSiHua.view === 'daxian' ? 'Decade Fortune' : 'Annual Fortune';

    const prompt = `Please analyze [${viewLabel} ${tTerm(selectedSiHua.starName)} with Hua ${SIHUA_SHORT[selectedSiHua.siHua]}] and its transforming influence, in the following structure:

**【Hua ${SIHUA_SHORT[selectedSiHua.siHua]} — Basic Meaning】**
Hua ${SIHUA_SHORT[selectedSiHua.siHua]} in the Ni Haixia system, and the special meaning of ${tTerm(selectedSiHua.starName)} with Hua ${SIHUA_SHORT[selectedSiHua.siHua]}.

**【Influence by Palace】**
${tTerm(selectedSiHua.starName)} with Hua ${SIHUA_SHORT[selectedSiHua.siHua]} falling in [${palaceName}], how the domain of that palace is affected and how Master Ni reads it.

**【Transformation Path】**
Hua ${SIHUA_SHORT[selectedSiHua.siHua]} entering ${palaceName}, its interactive influence on the Three Directions and Four Oppositions (opposite palace and two combination palaces).

**【Current Fortune Impact】**
In the ${viewLabel} dimension, this Hua ${SIHUA_SHORT[selectedSiHua.siHua]} affects the native’s recent fortune.

**【Practical Advice】**
Concrete actionable advice based on this transformation.`;

    sendMessage(prompt, true);
  }, [selectedSiHua]); 16

  const streamResponse = async (apiMessages: { role: 'user' | 'assistant'; content: string }[]) => {
    try {
      const res = await fetch('/api/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chart, messages: apiMessages }),
      });
      if (res.status === 404) throw new Error('api-missing');
      if (!res.ok) throw new Error('Request failed');
      if (!res.body) throw new Error('No response stream');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = '';

      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        for (const line of chunk.split('\n')) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6);
          if (data === '[DONE]') break;
          try {
            const delta = JSON.parse(data).delta?.text ?? '';
            assistantText += delta;
            setMessages(prev => {
              const updated = [...prev];
              updated[updated.length - 1] = { role: 'assistant', content: assistantText };
              return updated;
            });
          } catch { /* skip */ }
        }
      }
    } catch {
      // No AI backend in this build — keep the neutral placeholder instead of
      // surfacing a failed-request error.
      comingSoonRef.current = true;
      setComingSoon(true);
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  };

  const sendMessage = (text: string, hidden = false) => {
    if (!text.trim() || loadingRef.current || comingSoonRef.current) return;
    loadingRef.current = true;
    setLoading(true);

    const userMsg: Message = { role: 'user', content: text, hidden };
    const apiMessages = [...messagesRef.current, userMsg].map(m => ({
      role: m.role,
      content: m.content,
    }));

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    streamResponse(apiMessages);
  };

  const handleTopicClick = (topicKey: string) => {
    if (loadingRef.current) return;
    setActiveTopic(topicKey);
    sendMessage(TOPIC_PROMPTS[topicKey], true);
  };

  const handleSend = () => {
    sendMessage(input);
  };

  return (
    <div className="flex flex-col h-[min(44rem,80dvh)] min-h-0 min-w-0 rounded-xl overflow-hidden card-glass">

      {/* ── Topic buttons ── */}
      <div className="flex-shrink-0 px-2 pt-2.5 pb-2" style={{ borderBottom: '1px solid var(--t-border)', display: comingSoon ? 'none' : undefined }}>
        <div className="grid grid-cols-6 gap-1">
          {TOPICS.map(t => {
            const isActive = activeTopic === t.key;
            return (
              <button
                key={t.key}
                onClick={() => handleTopicClick(t.key)}
                disabled={loading}
                className="py-1.5 text-[10px] font-medium rounded-lg transition-all duration-150 disabled:opacity-40"
                style={{
                  background: isActive ? 'rgba(212,168,67,0.12)' : 'transparent',
                  border: `1px solid ${isActive ? 'rgba(212,168,67,0.3)' : 'var(--t-border)'}`,
                  color: isActive ? 'var(--t-gold)' : 'var(--t-faint)',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Messages ── */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4 min-h-0">

        {/* Graceful placeholder — no AI backend in the open-source / static build */}
        {comingSoon && (
          <div className="flex flex-col items-center justify-center h-full text-center px-2">
            <div className="text-4xl mb-4" style={{ color: 'var(--t-gold)', opacity: 0.25 }}>✦</div>
            <p className="text-[13px] font-medium mb-2" style={{ color: 'var(--t-gold)' }}>
              AI Interpretation — Coming Soon
            </p>
            <p className="text-[11px] leading-relaxed max-w-[15rem]" style={{ color: 'var(--t-faint)' }}>
              Chart reading works fully offline. AI insights are on the way.
            </p>
          </div>
        )}

        {/* Loading state before first message */}
        {messages.length === 0 && !comingSoon && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-4xl mb-3" style={{ color: 'var(--t-gold)', opacity: 0.1 }}>✦</div>
            <p className="text-[10px] animate-pulse" style={{ color: 'var(--t-faint)' }}>Generating destiny reading…</p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg, i) => {
            if (msg.role === 'user' && msg.hidden) return null;

            if (msg.role === 'user') {
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-end"
                >
                  <div
                    className="max-w-[85%] rounded-xl px-3 py-2 text-[11px]"
                    style={{
                      background: 'rgba(212,168,67,0.08)',
                      border: '1px solid rgba(212,168,67,0.18)',
                      color: 'var(--t-gold)',
                    }}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              );
            }

            const isLastMsg = i === messages.length - 1;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div
                  className="text-[9px] tracking-widest mb-2 flex items-center gap-1.5"
                  style={{ color: 'var(--t-faint)' }}
                >
                  <span style={{ color: 'var(--t-gold)', opacity: 0.4 }}>✦</span>
                  Divination reading
                </div>
                <AiContent text={msg.content} streaming={loading && isLastMsg} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* ── Input ── */}
      <div className="flex-shrink-0 px-3 pb-3 pt-2" style={{ borderTop: '1px solid var(--t-border)', display: comingSoon ? 'none' : undefined }}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Ask more, e.g. is this a good year to change jobs?"
            disabled={loading}
            className="flex-1 rounded-lg px-3 py-2 text-[11px] focus:outline-none transition-colors"
            style={{
              background: 'var(--t-card)',
              border: '1px solid var(--t-border)',
              color: 'var(--t-text)',
            }}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="px-3 py-2 rounded-lg text-[11px] font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: 'rgba(212,168,67,0.15)',
              border: '1px solid rgba(212,168,67,0.25)',
              color: 'var(--t-gold)',
            }}
          >
            {loading ? '…' : 'Ask'}
          </button>
        </div>
      </div>

    </div>
  );
}
