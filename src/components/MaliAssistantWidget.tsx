import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  MessageCircle,
  Plus,
  Send,
  Sparkles,
  Sprout,
  Stethoscope,
  X,
} from 'lucide-react';
import { localizeProduct } from '../i18n/catalogHi';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import type { AppRoute, Product } from '../types';
import {
  generateAssistantReply,
  type AssistantActionButton,
} from '../utils/assistantEngine';
import { formatINR } from '../utils/format';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { ProductPhoto } from './ProductPhoto';

interface MaliAssistantWidgetProps {
  currentRoute: AppRoute;
  cartSubtotal: number;
  hideTrigger: boolean;
  open: boolean;
  onOpenChange: (nextOpen: boolean) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onNavigate: (route: AppRoute) => void;
  onBookCheckup: (issue?: string) => void;
}

interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  tips?: string[];
  products?: Product[];
  actions?: AssistantActionButton[];
}

const COPY: Record<
  Language,
  {
    pill: string;
    title: string;
    subtitle: string;
    placeholder: string;
    welcome: string;
    chips: string[];
    addBtn: string;
    addedBtn: string;
  }
> = {
  en: {
    pill: 'Plant AI',
    title: 'Mali AI Assistant',
    subtitle: '24×7 Plant Doctor • Khaad & Delivery',
    placeholder: 'Ask about yellow leaves, Tulsi, 452010...',
    welcome:
      'Namaste! Tell me your plant symptom, ask for Pure Khaad / Plants, or type your 6-digit pincode to check delivery & ₹699 free shipping.',
    chips: [
      'Yellow leaves / dying plant',
      'Pure Vermicompost & ₹699 Kit',
      'Banarasi Paan & Tulsi price',
      'Pincode delivery & Indore COD',
      '₹99 Video Plant Clinic',
    ],
    addBtn: 'Add',
    addedBtn: 'Added',
  },
  hi: {
    pill: 'पौधा सहायक',
    title: 'माली AI सहायक',
    subtitle: '24×7 प्लांट डॉक्टर • खाद व डिलीवरी',
    placeholder: 'पीले पत्ते, तुलसी, 452010 पूछें...',
    welcome:
      'नमस्ते! अपने पौधे की समस्या लिखें, शुद्ध खाद/पौधे खोजें, या डिलीवरी व ₹699 फ्री शिपिंग जांचने के लिए 6-अंकीय पिनकोड लिखें।',
    chips: [
      'पत्ते पीले पड़ रहे हैं',
      'शुद्ध वर्मीकम्पोस्ट व ₹699 किट',
      'बनारसी पान व तुलसी कीमत',
      'डिलीवरी चार्ज व इंदौर COD',
      '₹99 लाइव वीडियो जांच',
    ],
    addBtn: 'जोड़ें',
    addedBtn: 'जुड़ा',
  },
  hinglish: {
    pill: 'Mali AI',
    title: 'Mali AI Plant Helper',
    subtitle: '24×7 Plant Doctor • Pure Khaad & Delivery',
    placeholder: 'Peela patta, Tulsi, ya pincode likhein...',
    welcome:
      'Namaste! Apne paudhe ki dikkat batayein, pure khaad / plants dekhein, ya ₹699 free delivery check karne ke liye apna city/pincode likhein.',
    chips: [
      'Patte peele / paudha sukh raha hai',
      'Shuddh Khaad & ₹699 Kit',
      'Banarasi Paan & Tulsi rate',
      'Delivery time & Indore COD',
      '₹99 Video Plant Clinic',
    ],
    addBtn: 'Add',
    addedBtn: 'Added',
  },
};

export const MaliAssistantWidget: React.FC<MaliAssistantWidgetProps> = ({
  currentRoute,
  cartSubtotal,
  hideTrigger,
  open,
  onOpenChange: setOpen,
  onAddToCart,
  onQuickView,
  onNavigate,
  onBookCheckup,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [input, setInput] = useState('');
  const [addedId, setAddedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'bot',
      text: c.welcome,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome'
        ? [{ id: 'welcome', role: 'bot', text: c.welcome }]
        : prev
    );
  }, [c.welcome]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [open, messages]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (currentRoute === '/admin') return null;

  const sendQuery = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const reply = generateAssistantReply(text, lang, cartSubtotal);
    const stamp = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, role: 'user', text },
      {
        id: `b-${stamp + 1}`,
        role: 'bot',
        text: reply.text,
        tips: reply.tips,
        products: reply.products,
        actions: reply.actions,
      },
    ]);
    setInput('');
  };

  const handleAction = (btn: AssistantActionButton) => {
    if (btn.kind === 'navigate' && btn.route) {
      setOpen(false);
      onNavigate(btn.route);
    } else if (btn.kind === 'book-clinic') {
      setOpen(false);
      onBookCheckup(btn.clinicIssue);
    } else if (btn.kind === 'whatsapp') {
      window.open(buildWhatsAppLink(btn.whatsappText || 'Namaste Mali India 🌿'), '_blank', 'noopener,noreferrer');
    }
  };

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((cur) => (cur === product.id ? null : cur));
    }, 1500);
  };

  return (
    <div className="print:hidden">
      {/* Chat Drawer Panel */}
      {open && (
        <section
          role="dialog"
          aria-label={c.title}
          className="fixed right-3 bottom-[76px] z-50 flex max-h-[min(74vh,560px)] w-[calc(100vw-1.5rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-[#DF9D26]/65 bg-[#FFFDF8] shadow-[0_24px_60px_rgba(12,71,45,0.28)] sm:right-5 md:bottom-5"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-2 border-b border-[#DCD6C8] bg-[#0C472D] px-4 py-3 text-[#F7F5EE]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DF9D26]/60 bg-[#083521]">
                <Sprout className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <p className="truncate font-serif text-sm font-semibold">{c.title}</p>
                <p className="truncate text-[10.5px] text-[#EDEAE0]/85">{c.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-1.5 text-[#EDEAE0] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F7F5EE] p-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#0C472D] text-[#F7F5EE]'
                      : 'border border-[#DCD6C8] bg-[#FFFDF8] text-[#1C2621]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.tips && msg.tips.length > 0 && (
                    <ul className="mt-2 space-y-1 border-t border-[#DCD6C8]/80 pt-2 text-[11px] text-[#4A5951]">
                      {msg.tips.map((tip, i) => (
                        <li key={i}>• {tip}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Product Cards */}
                {msg.products && msg.products.length > 0 && (
                  <div className="w-full space-y-2">
                    {msg.products.map((prod) => {
                      const loc = localizeProduct(prod, lang);
                      const isAdded = addedId === prod.id;
                      return (
                        <div
                          key={prod.id}
                          className="flex items-center gap-2.5 rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-2"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setOpen(false);
                              onQuickView(prod);
                            }}
                            className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#DCD6C8]/60"
                          >
                            <ProductPhoto
                              productId={prod.id}
                              alt={loc.displayName}
                              fallbackIllustration={prod.illustration}
                            />
                          </button>
                          <div className="min-w-0 flex-1">
                            <button
                              type="button"
                              onClick={() => {
                                setOpen(false);
                                onQuickView(prod);
                              }}
                              className="block w-full truncate text-left font-serif text-xs font-semibold text-[#0C472D] hover:underline"
                            >
                              {loc.displayName}
                            </button>
                            <p className="text-[11px] font-semibold text-[#1C2621]">
                              {formatINR(prod.price)}{' '}
                              <span className="font-normal text-[#4A5951]">· {loc.unit}</span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(prod)}
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                              isAdded
                                ? 'bg-[#DF9D26] text-[#1C2621]'
                                : 'bg-[#0C472D] text-[#F7F5EE] hover:bg-[#083521]'
                            }`}
                          >
                            {isAdded ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                            <span>{isAdded ? c.addedBtn : c.addBtn}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Action Buttons */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {msg.actions.map((btn, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleAction(btn)}
                        className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                          btn.kind === 'book-clinic'
                            ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE] hover:bg-[#083521]'
                            : 'border-[#DCD6C8] bg-[#FFFDF8] text-[#0C472D] hover:border-[#0C472D]'
                        }`}
                      >
                        {btn.kind === 'book-clinic' && <Stethoscope className="h-3 w-3 text-[#DF9D26]" />}
                        {btn.kind === 'whatsapp' && <MessageCircle className="h-3 w-3 text-[#25D366]" />}
                        <span>{btn.label}</span>
                        {btn.kind === 'navigate' && <ArrowUpRight className="h-3 w-3" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {c.chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendQuery(chip)}
                  className="rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2.5 py-1 text-[10.5px] font-medium text-[#0C472D] hover:border-[#0C472D] hover:bg-[#EDEAE0]"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
            className="flex items-center gap-2 border-t border-[#DCD6C8] bg-[#FFFDF8] p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={c.placeholder}
              className="flex-1 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2 text-xs text-[#1C2621] focus:border-[#0C472D] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0C472D] text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-45"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Pill */}
      {!open && !hideTrigger && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={c.title}
          className="fixed right-2.5 bottom-[70px] z-40 inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/80 bg-[#0C472D]/95 px-2.5 py-1.5 text-[11px] font-semibold text-[#F7F5EE] shadow-[0_10px_28px_rgba(4,20,13,0.65)] backdrop-blur-sm transition-transform hover:scale-[1.03] hover:bg-[#083521] sm:right-5 sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-xs md:bottom-5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DF9D26] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DF9D26]" />
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" />
          <span>{c.pill}</span>
        </button>
      )}
    </div>
  );
};
