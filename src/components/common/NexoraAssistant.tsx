import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bot, Send, Sparkles, X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actionLabel?: string;
  actionPath?: string;
}

const STARTER_PROMPTS = [
  'Academic project packages',
  'Web or e-commerce quote',
  'Show live portfolio',
  'Book a consultation',
];

function buildAssistantReply(input: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = input.toLowerCase();

  if (q.includes('academic') || q.includes('b.tech') || q.includes('m.tech') || q.includes('mca') || q.includes('9999') || q.includes('14999') || q.includes('student')) {
    return {
      text: 'Our Academic Project Development offers two fixed packages exclusively for students: Package 01 (₹9,999/-) for complete code, GitHub & deployment setup, and Package 02 (₹14,999/-) adding college/IEEE documentation, PPT, and extended technical explanation.',
      actionLabel: 'Compare Academic Packages',
      actionPath: '/pricing',
    };
  }

  if (q.includes('portfolio') || q.includes('work') || q.includes('agvia') || q.includes('nexion') || q.includes('siid') || q.includes('live')) {
    return {
      text: 'We showcase four live deployed platforms in Our Work: AGVIA (Fashion E-commerce), Sri Venkateswara Home Solutions (Business Showcase), NEXION (Tech Agency), and SIID Solutions (AI Construction Tech), alongside academic blueprints.',
      actionLabel: 'View Live Portfolio',
      actionPath: '/our-work',
    };
  }

  if (q.includes('book') || q.includes('consult') || q.includes('call') || q.includes('meeting') || q.includes('slot')) {
    return {
      text: 'You can choose a convenient Mon–Sat IST time slot on our Consultation page and confirm directly via WhatsApp with Venkat (9032306961), Manoj (6305520976), Sai (9573353019), or Manoj Bandreddy (7075834783).',
      actionLabel: 'Book Consultation',
      actionPath: '/book-consultation',
    };
  }

  if (q.includes('ai') || q.includes('rag') || q.includes('chatbot') || q.includes('llm')) {
    return {
      text: 'Our AI & Automation division builds custom customer support chatbots, RAG document assistants, LLM integrations, and workflow automation—quoted specifically to your document and integration scope.',
      actionLabel: 'Explore AI Solutions',
      actionPath: '/services/ai-solutions',
    };
  }

  if (q.includes('ecommerce') || q.includes('e-commerce') || q.includes('web') || q.includes('mobile') || q.includes('quote') || q.includes('price') || q.includes('marketing')) {
    return {
      text: 'For Web & E-commerce, Mobile Apps, AI Chatbots, Digital Marketing, and Custom Software, we prepare a tailored scope quote. Use our interactive Quotation Builder to pick your modules and timeline.',
      actionLabel: 'Open Quotation Builder',
      actionPath: '/get-a-quote',
    };
  }

  return {
    text: 'VM Nexora Solutions (Hyderabad) delivers six technology divisions: Academic Projects, Web & E-commerce, Mobile Apps, AI & Automation, Digital Marketing & SEO, and Custom Software. How can I help you get started?',
    actionLabel: 'Explore All Services',
    actionPath: '/services',
  };
}

export function NexoraAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Hi! I am the VM Nexora Solutions Advisor. Ask about our 6 service divisions, academic packages (₹9,999/- & ₹14,999/-), live portfolio, or booking a consultation.',
    },
  ]);

  const listEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = buildAssistantReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'assistant',
          ...reply,
        },
      ]);
      setIsTyping(false);
    }, 480);
  };

  return (
    <div className="relative flex flex-col items-end">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            className="mb-3 flex max-h-[72dvh] w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-[#DCE8F7] bg-white shadow-2xl"
            role="dialog"
            aria-label="VM Nexora AI Solutions Advisor"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#092B59] to-[#0759D1] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
                  <Bot className="h-4 w-4 text-white" />
                </span>
                <div>
                  <p className="text-sm font-bold leading-tight">Nexora Advisor</p>
                  <p className="text-[10px] text-[#C7DCF7]">Project &amp; Service Guide</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                aria-label="Close AI Advisor"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F1F7FF]/40 p-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className={cn(
                    'flex flex-col',
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-xs',
                      msg.sender === 'user'
                        ? 'rounded-br-sm bg-[#0759D1] text-white'
                        : 'rounded-bl-sm border border-[#DCE8F7] bg-white text-[#102A50]'
                    )}
                  >
                    <p>{msg.text}</p>
                    {msg.actionPath && msg.actionLabel ? (
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          navigate(msg.actionPath!);
                        }}
                        className="mt-2.5 inline-flex items-center gap-1 rounded-lg bg-[#F1F7FF] px-2.5 py-1.5 text-[11px] font-bold text-[#0759D1] transition-colors hover:bg-[#0759D1] hover:text-white cursor-pointer"
                      >
                        <span>{msg.actionLabel}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    ) : null}
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-flex items-center gap-1 rounded-2xl border border-[#DCE8F7] bg-white px-3.5 py-2.5"
                  aria-label="Assistant is typing"
                >
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      animate={{ y: [0, -4, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: dot * 0.14,
                      }}
                      className="h-1.5 w-1.5 rounded-full bg-[#0759D1]"
                    />
                  ))}
                </motion.div>
              ) : null}

              <div ref={listEndRef} />
            </div>

            {/* Starter Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-[#DCE8F7] bg-white px-3 py-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-2.5 py-1 text-[11px] font-semibold text-[#0759D1] transition-colors hover:border-[#0759D1] cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-[#DCE8F7] bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about services or quotes..."
                aria-label="Ask Nexora Advisor"
                className="flex-1 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/40 px-3 py-2 text-xs text-[#092B59] placeholder:text-[#60738D] focus:border-[#0759D1] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0759D1] text-white transition-colors hover:bg-[#092B59] disabled:opacity-40 cursor-pointer"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[#DCE8F7] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#092B59] shadow-card transition-colors hover:border-[#0759D1] hover:bg-[#F1F7FF] hover:text-[#0759D1] sm:px-4 cursor-pointer"
        aria-label="Open VM Nexora AI Advisor"
        aria-expanded={open}
      >
        <Sparkles className="h-4 w-4 text-[#0759D1]" />
        <span className="hidden sm:inline">AI Advisor</span>
      </motion.button>
    </div>
  );
}
