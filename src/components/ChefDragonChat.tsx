import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../types';

export default function ChefDragonChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Aapka swagat hai, honored guest! 🐉 I am Chef Dragon, your dedicated luxury culinary assistant for **Picking Chinese Food**.\n\nI can suggest our exquisite delicacies, answer menu questions, or help you craft the perfect feast in English or Urdu! Try our legendary **Special Chowmin** today. How may I serve you?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const quickQuestions = [
    "What are your best sellers?",
    "Which soup should I try?",
    "Recommend spicy dishes.",
    "Show seafood dishes.",
    "Help me place an order.",
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          history: messages,
        }),
      });

      if (!response.ok) {
        throw new Error('Network response error');
      }

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: 'bot',
        text: "I apologize, my guest. A localized thunderstorm in my dragon furnace interrupted my thought. Please message me again, or click on our direct WhatsApp button to order!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chatbot Trigger Button */}
      <div className="fixed bottom-24 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(true)}
          className="relative w-14 h-14 rounded-full bg-black border-2 border-gold flex items-center justify-center text-gold cursor-pointer pulse-gold group shadow-2xl z-40"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Open Chef Dragon AI"
        >
          {/* Dragon Glowing Aura */}
          <div className="absolute inset-0 rounded-full bg-radial from-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
          
          <Bot className="w-7 h-7 text-gold group-hover:rotate-12 transition-transform duration-300" />
          
          {/* Small notification badge */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-rich opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-yellow-rich text-[9px] text-black font-extrabold items-center justify-center">AI</span>
          </span>
        </motion.button>
      </div>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-6 right-6 w-[92vw] sm:w-[400px] h-[550px] max-h-[82vh] rounded-2xl glass-panel-heavy shadow-2xl overflow-hidden flex flex-col border border-gold/30 z-50 gold-glow"
          >
            {/* Chat Header */}
            <div className="relative p-4 border-b border-gold/20 flex items-center justify-between bg-black/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center bg-black">
                  <span className="text-xl">🐉</span>
                </div>
                <div>
                  <h3 className="font-serif text-gold font-bold text-sm tracking-wide flex items-center gap-1.5">
                    Chef Dragon AI <Sparkles className="w-3.5 h-3.5 text-yellow-rich animate-pulse" />
                  </h3>
                  <p className="text-[10px] text-gold-light/60 font-mono">Picking Chinese Food Assistant</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-gold/10 text-gold-light/60 hover:text-gold transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Message Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-black/80 to-black/95">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center border text-xs shrink-0 ${
                    msg.sender === 'user' ? 'border-yellow-rich/40 bg-yellow-rich/10 text-yellow-rich' : 'border-gold/40 bg-gold/10 text-gold'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap relative ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-br from-yellow-rich/15 to-yellow-rich/5 border border-yellow-rich/20 text-white rounded-tr-none'
                      : 'bg-gradient-to-br from-gold/10 to-gold/2 border border-gold/15 text-gold-light rounded-tl-none'
                  }`}>
                    {/* Render Markdown-like links beautifully */}
                    {msg.text.includes('[') && msg.text.includes('](') ? (
                      msg.text.split('\n').map((para, pIdx) => {
                        const linkRegex = /\[(.*?)\]\((.*?)\)/g;
                        let lastIndex = 0;
                        let match;
                        const elements = [];

                        while ((match = linkRegex.exec(para)) !== null) {
                          // Text before match
                          if (match.index > lastIndex) {
                            elements.push(para.substring(lastIndex, match.index));
                          }
                          // Link element
                          elements.push(
                            <a
                              key={match[2]}
                              href={match[2]}
                              target="_blank"
                              rel="noreferrer"
                              className="text-yellow-rich underline font-bold hover:text-gold transition-colors"
                            >
                              {match[1]}
                            </a>
                          );
                          lastIndex = linkRegex.lastIndex;
                        }

                        if (lastIndex < para.length) {
                          elements.push(para.substring(lastIndex));
                        }

                        return <p key={pIdx} className="mb-2 last:mb-0">{elements}</p>;
                      })
                    ) : (
                      msg.text
                    )}
                    <span className="block text-[8px] text-right mt-1.5 opacity-40 font-mono">{msg.timestamp}</span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2.5 max-w-[85%] mr-auto">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center border border-gold/40 bg-gold/10 text-gold text-xs shrink-0 animate-spin">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-gold/10 to-gold/2 border border-gold/15 rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce duration-600" />
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce duration-600 delay-150" />
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce duration-600 delay-300" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Helper Questions */}
            <div className="px-4 py-2 border-t border-gold/10 bg-black/90 flex gap-2 overflow-x-auto scrollbar-none shrink-0">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  disabled={isLoading}
                  className="px-2.5 py-1 text-[10px] text-gold-light border border-gold/20 rounded-full hover:border-gold hover:bg-gold/10 transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Message Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-gold/20 bg-black flex gap-2 items-center"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Aap kya khana chahenge? Ask me..."
                disabled={isLoading}
                className="flex-1 bg-neutral-900 border border-gold/20 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="p-2 rounded-xl bg-gold text-black hover:bg-yellow-rich hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:scale-100"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
