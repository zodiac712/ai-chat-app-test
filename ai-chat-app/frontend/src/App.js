import React, { useState, useRef, useEffect, useCallback } from 'react';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const formatTime = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(date);
};

const formatMessage = (text) => {
  const lines = text.split('\n');
  
  return lines.map((line, lineIndex) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    const formatted = parts.map((part, partIndex) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={partIndex}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
    
    return (
      <span key={lineIndex}>
        {formatted}
        {lineIndex < lines.length - 1 && <br />}
      </span>
    );
  });
};

const Message = ({ message, isUser, timestamp, isNew }) => {
  return (
    <div className={`message ${isUser ? 'message-user' : 'message-ai'} ${isNew ? 'message-new' : ''}`}>
      {!isUser && (
        <div className="message-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
      )}
      <div className="message-content">
        <div className="message-bubble">
          <p>{formatMessage(message)}</p>
        </div>
        <span className="message-time">{formatTime(timestamp)}</span>
      </div>
    </div>
  );
};

const TypingIndicator = () => {
  return (
    <div className="message message-ai typing-indicator-wrapper">
      <div className="message-avatar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      </div>
      <div className="typing-indicator">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
};

const ErrorToast = ({ message, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="error-toast">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <span>{message}</span>
      <button onClick={onDismiss} aria-label="Dismiss">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
};

function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    const fetchWelcome = async () => {
      try {
        const response = await fetch(`${API_URL}/api/welcome`);
        if (response.ok) {
          const data = await response.json();
          setMessages([{
            id: 'welcome',
            text: data.message,
            isUser: false,
            timestamp: new Date(data.timestamp || Date.now())
          }]);
        } else {
          setMessages([{
            id: 'welcome',
            text: "👋 Welcome to Verba Tech Store! I'm here to help you find the perfect product. Say 'hi' or 'menu' to see what we have!",
            isUser: false,
            timestamp: new Date()
          }]);
        }
      } catch (err) {
        setMessages([{
          id: 'welcome',
          text: "👋 Welcome to Verba Tech Store! I'm here to help you find the perfect product. Say 'hi' or 'menu' to see what we have!",
          isUser: false,
          timestamp: new Date()
        }]);
      } finally {
        setIsLoading(false);
        inputRef.current?.focus();
      }
    };

    fetchWelcome();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  const sendMessage = async (e) => {
    e.preventDefault();
    
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isLoading) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      text: trimmedInput,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: trimmedInput }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      const aiMessage = {
        id: data.id || `ai-${Date.now()}`,
        text: data.message,
        isUser: false,
        timestamp: new Date(data.timestamp || Date.now()),
        isNew: true
      };
      
      setMessages(prev => [...prev, aiMessage]);
      
      setTimeout(() => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === aiMessage.id ? { ...msg, isNew: false } : msg
          )
        );
      }, 500);

    } catch (err) {
      setError('Unable to connect to the server. Please try again.');
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="app">
      <div className="bg-gradient"></div>
      <div className="bg-pattern"></div>
      
      <div className="chat-container">
        <header className="chat-header">
          <div className="header-brand">
            <div className="brand-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="brand-text">
              <h1>Verba Tech</h1>
              <span className="status">
                <span className="status-dot"></span>
                Online
              </span>
            </div>
          </div>
        </header>

        <main className="chat-messages">
          {messages.map((msg) => (
            <Message
              key={msg.id}
              message={msg.text}
              isUser={msg.isUser}
              timestamp={msg.timestamp}
              isNew={msg.isNew}
            />
          ))}
          {isLoading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </main>

        <footer className="chat-input-area">
          <form onSubmit={sendMessage} className="input-form">
            <div className="input-wrapper">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about products, prices, or say hi..."
                disabled={isLoading}
                aria-label="Message input"
              />
              <button 
                type="submit" 
                disabled={!inputValue.trim() || isLoading}
                aria-label="Send message"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </form>
          <p className="input-hint">Try: "How much is the keyboard?" • "Show me electronics" • "What's the cheapest item?"</p>
        </footer>
      </div>

      {error && <ErrorToast message={error} onDismiss={() => setError(null)} />}
    </div>
  );
}

export default App;
