
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { getBotResponse } from '../services/geminiService';
import { FAQS } from '../constants';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'bot', text: "Hello! How can I help you with your virtual needs today?" }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showFaqs, setShowFaqs] = useState(true);
  const chatMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [messages, isLoading, showFaqs]);

  // Reset the chatbot state when it is opened to ensure a fresh start.
  useEffect(() => {
    if (isOpen) {
      setMessages([
        { sender: 'bot', text: "Hello! How can I help you with your virtual needs today?" }
      ]);
      setShowFaqs(true);
      setUserInput('');
      setIsLoading(false);
    }
  }, [isOpen]);

  const sendMessage = async (messageText: string) => {
    const trimmedMessage = messageText.trim();
    if (!trimmedMessage || isLoading) return;

    if (showFaqs) setShowFaqs(false);
    if (userInput) setUserInput('');

    setMessages(prev => [...prev, { sender: 'user', text: trimmedMessage }]);
    setIsLoading(true);

    try {
      const botResponse = await getBotResponse(trimmedMessage);
      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    } catch (error)
      {
      console.error("Error getting bot response:", error);
      setMessages(prev => [...prev, { sender: 'bot', text: "Sorry, I'm having trouble connecting. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessage(userInput);
    }
  };

  return (
    <>
      <div className={`fixed bottom-5 right-5 z-50 transition-all duration-200 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-french-bistre text-white rounded-full p-4 shadow-lg hover:bg-french-bistre/90 focus:outline-none focus:ring-2 focus:ring-baby-blue"
          aria-label="Open chat"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>

      <div 
        className={`fixed bottom-0 right-0 sm:bottom-5 sm:right-5 z-50 w-full sm:max-w-sm h-[85vh] sm:h-[70vh] flex flex-col bg-oxford-blue/80 backdrop-blur-md rounded-t-2xl sm:rounded-xl shadow-2xl transition-all duration-300 ease-in-out ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`} 
        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
      >
        <header className="flex items-center justify-between p-4 border-b border-oxford-blue">
          <h3 className="font-montserrat text-lg font-bold text-white">Operis Assistant</h3>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div ref={chatMessagesRef} className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.sender === 'user' ? 'bg-french-bistre text-white rounded-br-none' : 'bg-oxford-blue text-gray-200 rounded-bl-none'}`}>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}

          {showFaqs && !isLoading && (
            <div className="pt-2">
              <p className="text-sm text-gray-400 mb-3 ml-1">Or choose a common question:</p>
              <div className="flex flex-col items-start gap-2">
                {FAQS.map((faq, index) => (
                  <button
                    key={index}
                    onClick={() => sendMessage(faq.question)}
                    className="w-full text-left px-4 py-2 text-sm text-gray-300 bg-oxford-blue/60 border border-oxford-blue rounded-lg hover:bg-oxford-blue hover:border-baby-blue/50 transition-colors"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isLoading && (
            <div className="flex justify-start">
               <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-2xl bg-oxford-blue text-gray-200 rounded-bl-none">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-baby-blue rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-baby-blue rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-baby-blue rounded-full animate-pulse"></div>
                </div>
               </div>
            </div>
          )}
        </div>

        <footer className="p-4 border-t border-oxford-blue">
          <div className="flex items-center">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a question..."
              className="flex-1 bg-oxford-blue/80 border border-oxford-blue rounded-full px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-baby-blue"
              disabled={isLoading}
            />
            <button onClick={() => sendMessage(userInput)} className="ml-3 bg-french-bistre text-white rounded-full p-2 hover:bg-french-bistre/90 disabled:opacity-50" disabled={isLoading}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
              </svg>
            </button>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Chatbot;
