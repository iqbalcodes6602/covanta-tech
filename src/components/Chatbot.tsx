import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, ChevronLeft, Loader2, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { EMAIl_KEY } from '@/App';
import { Link } from 'react-router-dom';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  options?: string[];
  timestamp: Date;
}

interface ConversationData {
  service?: string;
  industry?: string;
  projectScale?: string;
  timeline?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  company?: string;
  projectDescription?: string;
  location?: string;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [conversationData, setConversationData] = useState<ConversationData>({});
  const [isSending, setIsSending] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const conversationFlow = [
    {
      question: "Hello! 👋 I'm Covanta's assistant. How can I help you today?",
      options: [
        "Get a Quote for Services",
        "Learn About Products",
        "Schedule Consultation",
        "Technical Support",
        "General Inquiry"
      ],
      field: 'service'
    },
    {
      question: "Great! Which service are you interested in?",
      options: [
        "Clean Room Solutions",
        "Water Treatment Systems",
        "Waste Management",
        "Consulting Services",
        "Maintenance & Support"
      ],
      field: 'serviceType'
    },
    {
      question: "What industry are you in?",
      options: [
        "Pharmaceutical",
        "Biotechnology",
        "Electronics",
        "Food & Beverage",
        "Healthcare",
        "Manufacturing",
        "Research & Development",
        "Other"
      ],
      field: 'industry'
    },
    {
      question: "What's the scale of your project?",
      options: [
        "Small (< ₹50 Lakhs)",
        "Medium (₹50L - ₹5 Cr)",
        "Large (₹5 - ₹50 Cr)",
        "Enterprise (> ₹50 Cr)"
      ],
      field: 'projectScale'
    },
    {
      question: "When do you need this completed?",
      options: [
        "Immediate (< 1 month)",
        "Short term (1-3 months)",
        "Medium term (3-6 months)",
        "Long term (6+ months)",
        "Planning phase"
      ],
      field: 'timeline'
    },
    {
      question: "Could you briefly describe your project requirements? (type your answer)",
      options: [],
      field: 'projectDescription',
      freeText: true
    },
    {
      question: "Perfect! Now I need some contact details. What's your first name?",
      options: [],
      field: 'firstName',
      freeText: true
    },
    {
      question: "And your last name?",
      options: [],
      field: 'lastName',
      freeText: true
    },
    {
      question: "What's your email address?",
      options: [],
      field: 'email',
      freeText: true
    },
    {
      question: "Your phone number?",
      options: [],
      field: 'phone',
      freeText: true
    },
    {
      question: "Company/Organization name?",
      options: [],
      field: 'company',
      freeText: true
    },
    {
      question: "Finally, what's your project location?",
      options: [],
      field: 'location',
      freeText: true
    }
  ];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial message
      setTimeout(() => {
        addBotMessage(conversationFlow[0].question, conversationFlow[0].options);
      }, 500);
    }
  }, [isOpen]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  const addBotMessage = (text: string, options?: string[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      options,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
    setIsTyping(false);
  };

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleOptionClick = (option: string) => {
    addUserMessage(option);
    processUserResponse(option);
  };

  const handleSendMessage = () => {
    if (inputValue.trim() && conversationFlow[currentStep]?.freeText) {
      addUserMessage(inputValue);
      processUserResponse(inputValue);
      setInputValue('');
    }
  };

  const processUserResponse = (response: string) => {
    const currentField = conversationFlow[currentStep]?.field;
    if (currentField) {
      setConversationData(prev => ({ ...prev, [currentField]: response }));
    }

    setIsTyping(true);
    
    setTimeout(() => {
      if (currentStep < conversationFlow.length - 1) {
        setCurrentStep(prev => prev + 1);
        const nextStep = conversationFlow[currentStep + 1];
        addBotMessage(nextStep.question, nextStep.options);
      } else {
        // End of conversation - send email
        submitToEmail();
      }
    }, 1000);
  };

  const submitToEmail = async () => {
    setIsSending(true);
    addBotMessage("Thank you! I'm sending your information to our team...");

    const formData = new FormData();
    formData.append("access_key", EMAIl_KEY);
    
    // Add all conversation data to form
    Object.entries(conversationData).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    
    // Add conversation summary
    const summary = messages.map(m => `${m.sender === 'bot' ? 'Bot' : 'User'}: ${m.text}`).join('\n');
    formData.append("conversation_summary", summary);
    formData.append("source", "ChatBot");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        addBotMessage("✅ Perfect! Your inquiry has been sent to our team. We'll get back to you within 24 hours. Is there anything else I can help you with?");
        setTimeout(() => {
          setCurrentStep(0);
          setConversationData({});
        }, 3000);
      } else {
        addBotMessage("❌ I encountered an issue sending your inquiry. Please try again or contact us directly at info@covanta.in");
      }
    } catch (error) {
      addBotMessage("❌ I encountered an issue. Please try again or contact us directly at info@covanta.in");
    } finally {
      setIsSending(false);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentStep(0);
    setConversationData({});
    setInputValue('');
    setTimeout(() => {
      addBotMessage(conversationFlow[0].question, conversationFlow[0].options);
    }, 500);
  };

  return (
    <>
      {/* Chat Button */}
      <div
        className="fixed bottom-6 right-20 z-50"
      >
        <a
          href="http://wa.me/916394995496"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'inline-block' }}
        >
          <Button
            className="mr-3 p-0 w-14 h-14 rounded-full shadow-lg bg-gradient-to-r from-primary to-accent hover:shadow-xl transition-all duration-300 hover:scale-110"
          >
              <svg style={{ height: '20px', width:'20px' }} viewBox="0 0 24 24" role="img"><title>WhatsApp icon</title><path fill="white" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          </Button>
        </a>
      </div>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="w-14 h-14 rounded-full shadow-lg bg-gradient-to-r from-primary to-accent hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <MessageSquare className="w-6 h-6 text-white" />
            </Button>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] h-[600px] bg-background rounded-xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-accent p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Covanta Assistant</h3>
                    <p className="text-xs opacity-90">Online • Ready to help</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={resetChat}
                    size="sm"
                    variant="ghost"
                    className="w-8 h-8 p-0 text-white hover:bg-white/20"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => setIsOpen(false)}
                    size="sm"
                    variant="ghost"
                    className="w-8 h-8 p-0 text-white hover:bg-white/20"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "flex gap-2",
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {message.sender === 'bot' && (
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <Bot className="w-5 h-5 text-primary" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[80%] rounded-lg p-3",
                        message.sender === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-muted'
                      )}
                    >
                      <p className="text-sm">{message.text}</p>
                      {message.options && message.options.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {message.options.map((option, idx) => (
                            <Button
                              key={idx}
                              onClick={() => handleOptionClick(option)}
                              variant="outline"
                              size="sm"
                              className="w-full justify-start text-left hover:bg-primary/10"
                            >
                              {option}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                    {message.sender === 'user' && (
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-accent" />
                      </div>
                    )}
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-2"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Bot className="w-5 h-5 text-primary" />
                    </div>
                    <div className="bg-muted rounded-lg p-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </motion.div>
                )}
                {isSending && (
                  <div className="flex items-center justify-center py-2">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            {conversationFlow[currentStep]?.freeText && !isSending && (
              <div className="border-t border-border p-4">
                <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1"
                  />
                  <Button type="submit" size="sm" className="bg-gradient-to-r from-primary to-accent">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;