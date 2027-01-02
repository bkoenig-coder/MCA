import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, Send } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useTranslation } from 'react-i18next';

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
  const [atTop, setAtTop] = useState(true);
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

  // On phones the button waits until the visitor scrolls, so it never covers the buttons of the first screen
  useEffect(() => {
    // (on pages too short to scroll it is there from the start)
    const onScroll = () => setAtTop(window.scrollY < 320 && document.documentElement.scrollHeight - window.innerHeight > 480);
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
            className="mt-2.5 block min-h-12 w-full rounded-lg border border-brand-indigo/35 bg-white px-4 py-2.5 text-center text-base font-semibold text-brand-ink transition-colors duration-200 hover:border-brand-indigo hover:bg-[#FBF6EA] disabled:cursor-not-allowed disabled:opacity-50"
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
    <div className="font-sans">
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && !(isMobile && atTop) && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              aria-label={t('siteUi.assistant.open')}
              style={{ borderRadius: '24px' }}
              className="relative z-10 flex h-12 min-w-12 items-center justify-center gap-2 sm:px-5 bg-brand-ink text-white shadow-[0_10px_20px_rgba(0,0,0,0.15)] transition-all duration-300 border border-brand-ink/20 hover:bg-white hover:text-brand-ink hover:border-brand-ink"
            >
              <MessageSquare className="w-4 h-4 text-brand-gold" />
              <span className="hidden sm:inline font-semibold text-[15px]">{t('siteUi.assistant.support')}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            role="dialog"
            aria-label={t('siteUi.assistant.dialog')}
            className="fixed inset-x-0 bottom-0 z-[90] flex h-[min(36rem,82dvh)] flex-col overflow-hidden rounded-t-2xl border border-brand-ink/10 bg-white shadow-[0_-8px_40px_rgba(6,28,63,0.28)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[560px] sm:max-h-[calc(100dvh-12.5rem)] sm:w-[400px] sm:rounded-xl short:bottom-0 short:right-0 short:z-[101] short:h-dvh short:max-h-none short:rounded-none sm:shadow-[0_10px_40px_rgba(6,28,63,0.25)]"
          >
            {/* Header */}
            <div className="carpet-field flex items-center justify-between py-2.5 pl-5 pr-2.5 text-white">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-brand-gold" />
                <div>
                  <h3 className="text-2xl leading-tight">{t('siteUi.assistant.title')}</h3>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-white/10"
                aria-label={t('siteUi.assistant.close')}
              >
                <X size={22} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 flex flex-col gap-3.5 bg-[#FBF6EA] sm:p-5">
              {messages.map((msg, idx) => {
                const isLatestModelMessage = msg.role === 'model' && idx === messages.length - 1;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "max-w-[88%] rounded-xl px-4 py-3 text-base leading-relaxed shadow-sm",
                      msg.role === 'user' 
                        ? "bg-brand-ink text-white self-end ml-auto" 
                        : "bg-white border border-brand-ink/10 text-brand-ink self-start"
                    )}
                  >
                    {msg.role === 'model' ? renderMessageText(modelText(msg), isLatestModelMessage) : <span className="whitespace-pre-wrap">{msg.text}</span>}
                  </motion.div>
                );
              })}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-brand-ink/10 text-brand-ink self-start px-4 py-3 shadow-sm flex items-center gap-1.5 rounded-xl"
                >
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Interactive Query Input */}
            <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t('siteUi.assistant.placeholder')}
                aria-label={t('siteUi.assistant.askLabel')}
                disabled={isTyping}
                className="min-h-12 min-w-0 flex-1 rounded-lg border border-slate-400 bg-white px-4 text-base text-slate-800 placeholder:text-slate-500 focus:border-brand-blue focus:outline-none"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                aria-label={t('siteUi.assistant.send')}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-ink text-brand-gold transition-colors hover:bg-brand-indigo disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={19} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
