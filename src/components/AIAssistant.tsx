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
            className="block w-full text-center mt-3 px-4 py-3 bg-white hover:bg-brand-mist border border-brand-ink/20 text-sm font-semibold text-brand-ink transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {buttonText}
          </button>
        );
      }
      return <span key={i} className="whitespace-pre-wrap">{part}</span>;
    });
  };

  if (isMobile && isGamePlaying) {
    return null;
  }

  return (
    <div className="font-sans">
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={t('siteUi.assistant.open')}
              className="flex min-h-12 items-center gap-2 rounded border border-white bg-brand-indigo px-4 font-semibold text-white shadow-md hover:bg-brand-blue transition-colors"
            >
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">{t('siteUi.assistant.support')}</span>
            </button>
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
            className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] h-[520px] max-h-[82vh] bg-white border border-slate-400 flex flex-col overflow-hidden rounded shadow-xl max-w-[calc(100vw-2rem)]"
          >
            {/* Header */}
            <div className="bg-brand-indigo text-white px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5" />
                <div>
                  <h3 className="text-base">{t('siteUi.assistant.title')}</h3>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-11 h-11 -mr-2 flex items-center justify-center hover:bg-white/10 transition-colors rounded"
                aria-label={t('siteUi.assistant.close')}
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 bg-brand-mist">
              {messages.map((msg, idx) => {
                const isLatestModelMessage = msg.role === 'model' && idx === messages.length - 1;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "max-w-[88%] px-4 py-3 text-[15px] leading-relaxed rounded",
                      msg.role === 'user' 
                        ? "bg-brand-blue text-white self-end ml-auto" 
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
                  className="bg-white border border-brand-ink/10 text-brand-ink self-start px-4 py-3 flex items-center gap-1.5 rounded"
                >
                  <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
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
                className="flex-1 min-w-0 min-h-11 px-3 text-base bg-white border border-slate-400 rounded focus:outline-none focus:border-brand-blue text-brand-ink placeholder:text-slate-600"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                aria-label={t('siteUi.assistant.send')}
                className="flex h-11 w-11 items-center justify-center bg-brand-blue text-white rounded hover:bg-brand-indigo transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
