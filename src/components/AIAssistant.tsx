import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, Send } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';
import { FIELD } from './PageParts';

type Topic = 'events' | 'about' | 'howto';
const TOPICS: Topic[] = ['events', 'about', 'howto'];
type ChatMessage = {
  role: 'user' | 'model';
  text?: string;
  kind?: 'greeting' | 'answer' | 'generic' | 'fallback';
  topic?: Topic;
};

export default function AIAssistant() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', kind: 'greeting' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isGamePlaying, setIsGamePlaying] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [away, setAway] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleGameStart = () => setIsGamePlaying(true);
    const handleGameEnd = () => setIsGamePlaying(false);

    window.addEventListener('game-started', handleGameStart);
    window.addEventListener('game-ended', handleGameEnd);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('game-started', handleGameStart);
      window.removeEventListener('game-ended', handleGameEnd);
    };
  }, []);

  // On phones the button must not cover what is being read: it waits on the first screen, leaves while the visitor
  // scrolls down, comes back when they scroll up or reach the end, and keeps off parts marked with data-no-help.
  useEffect(() => {
    let before = window.scrollY;
    let down = false;
    const onScroll = () => {
      const y = window.scrollY;
      const rest = document.documentElement.scrollHeight - window.innerHeight - y;
      if (Math.abs(y - before) > 6) {
        down = y > before;
        before = y;
      }
      const edge = window.innerHeight - 80;
      const keepOff = [...document.querySelectorAll('[data-no-help]')].some((part) => {
        const { top, bottom } = part.getBoundingClientRect();
        return top < edge && bottom > edge;
      });
      // (on pages too short to scroll it is there from the start)
      setAway(keepOff || (y < 320 && y + rest > 480) || (down && rest > 40));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const size = new ResizeObserver(onScroll);
    size.observe(document.body);
    return () => {
      window.removeEventListener('scroll', onScroll);
      size.disconnect();
    };
  }, []);

  // Canned model messages are stored by kind and translated when shown, so they follow the language switch.
  const menuText = () => TOPICS.map(k => '[ ' + t('siteUi.assistant.menu.' + k) + ' ]').join('\n');
  const modelText = (m: ChatMessage): string => {
    switch (m.kind) {
      case 'greeting':
        return t('siteUi.assistant.greeting') + '\n\n' + menuText();
      case 'answer':
        return t('siteUi.assistant.answers.' + m.topic) + '\n\n' + t('siteUi.assistant.followUp') + '\n\n' + menuText();
      case 'generic':
        return t('siteUi.assistant.generic');
      case 'fallback':
        return t('siteUi.assistant.fallback');
      default:
        return m.text || '';
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && !isMobile) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, isMobile]);

  const sendQuery = async (queryText: string) => {
    if (!queryText.trim() || isTyping) return;

    setMessages(prev => [...prev, { role: 'user', text: queryText }]);
    setIsTyping(true);

    // If it matches a quick menu option exactly, answer immediately with the prepared text
    const topic = TOPICS.find(k => t('siteUi.assistant.menu.' + k) === queryText.trim());
    if (topic) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'model', kind: 'answer', topic }]);
        setIsTyping(false);
      }, 500);
      return;
    }

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          language: i18n.language || 'en'
        })
      });

      if (!res.ok) throw new Error('AI service error');
      const data = await res.json();
      setMessages(prev => [...prev, data.reply ? { role: 'model', text: data.reply } : { role: 'model', kind: 'generic' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'model', kind: 'fallback' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const text = inputText;
    setInputText('');
    sendQuery(text);
  };

  const handleSelection = (selection: string) => {
    sendQuery(selection);
  };

  const renderMessageText = (text: string, isLatest: boolean) => {
    const parts = text.split(/(\[[^\]]+\])/g);
    return parts.map((part, i) => {
      if (part.startsWith('[') && part.endsWith(']')) {
        const buttonText = part.slice(1, -1).trim();
        return (
          <button
            key={i}
            onClick={() => handleSelection(buttonText)}
            disabled={!isLatest || isTyping}
            className="mt-2.5 block min-h-12 w-full bg-fg px-4 py-2.5 text-center text-base font-bold text-bg shadow-[inset_0_0_0_2px_var(--fg)] transition-colors hover:bg-bg hover:text-fg disabled:cursor-not-allowed disabled:bg-transparent disabled:text-fg disabled:opacity-60"
          >
            {buttonText}
          </button>
        );
      }
      // the line breaks around the buttons are spacing, not text
      if (!part.trim()) return null;
      return <span key={i} className="whitespace-pre-wrap">{parts.length > 1 ? part.trimEnd() : part}</span>;
    });
  };

  if (isMobile && isGamePlaying) {
    return null;
  }

  return (
    <div>
      {/* The button at the edge of the screen */}
      <AnimatePresence>
        {!isOpen && !(isMobile && away) && (
          <motion.button
            type="button"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            aria-label={t('siteUi.assistant.open')}
            className="on-black fixed bottom-4 right-4 z-50 flex h-[3.4rem] min-w-[3.4rem] items-center justify-center gap-2.5 text-lg font-bold outline-2 outline-white hover:bg-white hover:text-black hover:outline-black focus-visible:outline-4 sm:bottom-6 sm:right-6 sm:px-5"
          >
            <MessageSquare size={21} aria-hidden="true" />
            <span className="hidden sm:inline">{t('siteUi.assistant.support')}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            role="dialog"
            aria-label={t('siteUi.assistant.dialog')}
            className="on-white fixed inset-x-0 bottom-0 z-[90] flex h-[min(37rem,82dvh)] flex-col overflow-hidden outline-2 outline-black sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[37rem] sm:max-h-[calc(100dvh-8rem)] sm:w-[26rem]"
          >
            <div className="on-black flex items-center justify-between gap-4 py-2 pl-5 pr-2">
              <h3 className="text-2xl uppercase">{t('siteUi.assistant.title')}</h3>
              <button type="button" onClick={() => setIsOpen(false)} className="flex h-12 w-12 items-center justify-center hover:bg-fg hover:text-bg" aria-label={t('siteUi.assistant.close')}>
                <X size={26} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto overscroll-contain p-4 sm:p-5">
              {messages.map((msg, idx) => {
                const isLatestModelMessage = msg.role === 'model' && idx === messages.length - 1;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn('max-w-[90%] px-4 py-3 text-base', msg.role === 'user' ? 'on-black ml-auto self-end' : 'self-start bg-neutral-200')}
                  >
                    {msg.role === 'model' ? renderMessageText(modelText(msg), isLatestModelMessage) : <span className="whitespace-pre-wrap">{msg.text}</span>}
                  </motion.div>
                );
              })}
              {isTyping && (
                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-1.5 self-start bg-neutral-200 px-4 py-4">
                  {[0, 150, 300].map((delay) => <div key={delay} className="h-2 w-2 animate-bounce rounded-full bg-black" style={{ animationDelay: `${delay}ms` }} />)}
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t-2 border-fg p-3">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t('siteUi.assistant.placeholder')}
                aria-label={t('siteUi.assistant.askLabel')}
                disabled={isTyping}
                className={cn(FIELD, 'min-h-12 min-w-0 flex-1 py-2')}
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                aria-label={t('siteUi.assistant.send')}
                className="on-black flex h-[3.4rem] w-[3.4rem] shrink-0 items-center justify-center disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={21} aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
