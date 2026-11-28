import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  MapPin,
  AlertCircle,
  HelpCircle,
  User,
  Shield,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AiChatMessage, sendAiChatMessage } from '../../services/aiService';

export const AiAssistantView: React.FC = () => {
  const { currentLocation, airData, familyMembers, language } = useApp();

  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello! I am your **AirGuard AI Environmental Assistant**. I am actively tracking live air telemetry in **${currentLocation.name}** (AQI: ${airData.aqi}, PM2.5: ${airData.pm25} µg/m³, ${airData.isInversion ? 'Winter Inversion Active' : 'Active Circulation'}).\n\nI have loaded your family profile with ${familyMembers.length} members. How can I help you navigate today's air quality safely?`,
      citedData: {
        location: currentLocation.name,
        aqi: airData.aqi,
        primaryPollutant: airData.primaryPollutant,
        inversionActive: airData.isInversion,
        timestamp: 'Live Feed',
      },
      timestamp: 'Now',
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  const suggestedQuestions = [
    'Is it safe to go outside?',
    'Can I go running today?',
    'What is causing pollution in my area?',
    'Should I open my windows?',
    'What precautions should my family take?',
    'What is the best time to travel?',
    'Can my 4-year-old go to school today?',
  ];

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Handle Send Message
  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim() || isTyping) return;

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await sendAiChatMessage(text.trim(), messages, {
        location: currentLocation,
        airData,
        members: familyMembers,
        language,
      });
      setMessages((prev) => [...prev, response]);
    } catch (e) {
      console.warn('AI chat error:', e);
    } finally {
      setIsTyping(false);
    }
  };

  // Web Speech API: Voice Recognition
  const toggleListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported by your browser.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const rec = new SpeechRecognition();
    recognitionRef.current = rec;
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : 'en-US';

    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);

    rec.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (transcript) {
        setInputValue(transcript);
        handleSend(transcript);
      }
    };

    rec.start();
  };

  // Web Speech API: Text-to-Speech Read Aloud
  const speakMessage = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeakingId === id) {
      window.speechSynthesis.cancel();
      setIsSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*_#]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : 'en-US';
    utterance.rate = 1.0;

    utterance.onend = () => setIsSpeakingId(null);
    utterance.onerror = () => setIsSpeakingId(null);

    setIsSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const handleResetChat = () => {
    setMessages([messages[0]]);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setIsSpeakingId(null);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              AI AirGuard Assistant
            </h1>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-forest-800 text-emerald-800 dark:text-mint-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-500" />
              <span>Grounded in Live Telemetry</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
            Voice-enabled conversational environmental intelligence citing live atmospheric data in every response.
          </p>
        </div>

        <button
          onClick={handleResetChat}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border text-xs text-gray-500 dark:text-gray-300 hover:bg-forest-50 dark:hover:bg-forest-800/40 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Session</span>
        </button>
      </div>

      {/* Grounding Context Banner */}
      <div className="p-3.5 rounded-2xl bg-forest-50 dark:bg-forest-950/40 border border-forest-100 dark:border-forest-800/40 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span className="font-semibold text-forest-900 dark:text-white">Active Grounding:</span>
          <span className="text-emerald-700 dark:text-emerald-300 font-bold">{currentLocation.name}</span>
          <span className="text-gray-400">•</span>
          <span>AQI: <strong className="text-forest-900 dark:text-white">{airData.aqi}</strong></span>
          <span className="text-gray-400">•</span>
          <span>Inversion: <strong className="text-forest-900 dark:text-white">{airData.isInversion ? 'Active' : 'No'}</strong></span>
        </div>

        <div className="flex items-center gap-1.5 text-gray-400">
          <Shield className="w-3.5 h-3.5 text-emerald-500" />
          <span>{familyMembers.length} Family Profiles Connected</span>
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card p-4 sm:p-6 flex flex-col h-[520px]">
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-1 shadow-sm">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs leading-relaxed ${
                    isUser
                      ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border text-forest-900 dark:text-white rounded-tl-none'
                  }`}
                >
                  {/* Cited Data Pill for AI Responses */}
                  {!isUser && msg.citedData && (
                    <div className="mb-2.5 pb-2 border-b border-surface-light-border dark:border-surface-dark-border flex items-center justify-between text-[10px] text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1 font-mono">
                        <MapPin className="w-3 h-3 text-emerald-500" />
                        Grounded: {msg.citedData.location} (AQI {msg.citedData.aqi} • {msg.citedData.primaryPollutant}) • Updated {msg.citedData.timestamp}
                      </span>
                      <button
                        onClick={() => speakMessage(msg.id, msg.text)}
                        className="p-1 hover:text-emerald-500 rounded transition-colors"
                        title={isSpeakingId === msg.id ? 'Stop Speaking' : 'Read Aloud'}
                      >
                        {isSpeakingId === msg.id ? (
                          <VolumeX className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}

                  {/* Message Body (Markdown rendered) */}
                  <div className="whitespace-pre-line space-y-2">
                    {msg.text.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  <span
                    className={`block mt-2 text-[10px] text-right font-mono ${
                      isUser ? 'text-emerald-200' : 'text-gray-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-forest-800 text-white flex items-center justify-center shrink-0 mt-1 shadow-sm">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border flex items-center gap-1.5 text-gray-400 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                <span className="ml-1 text-[11px]">Evaluating atmospheric boundaries...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Suggested Question Chips */}
        <div className="py-2 overflow-x-auto flex items-center gap-1.5 border-t border-surface-light-border dark:border-surface-dark-border">
          {suggestedQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="shrink-0 px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-forest-900/60 hover:bg-emerald-50 dark:hover:bg-forest-800 text-[11px] font-medium text-forest-800 dark:text-gray-300 hover:text-emerald-700 transition-colors border border-transparent hover:border-emerald-300/40"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar with Voice Input */}
        <div className="pt-2 flex items-center gap-2">
          <button
            onClick={toggleListening}
            className={`p-2.5 rounded-2xl border transition-all ${
              isListening
                ? 'bg-rose-500 text-white border-rose-600 animate-pulse'
                : 'border-surface-light-border dark:border-surface-dark-border text-gray-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-forest-50 dark:hover:bg-forest-900/40'
            }`}
            title={isListening ? 'Stop listening' : 'Speak your question (Web Speech)'}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything (e.g. Can my grandmother go for a walk at 5 PM?)..."
            className="flex-1 px-4 py-2.5 text-xs rounded-2xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark text-forest-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <button
            onClick={() => handleSend()}
            disabled={!inputValue.trim() || isTyping}
            className="p-2.5 rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 disabled:hover:bg-emerald-600 transition-colors shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

