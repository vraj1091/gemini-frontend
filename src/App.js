import React, { useState, useEffect } from 'react';
import ChatContainer from './components/ChatContainer';
import MessageInput from './components/MessageInput';
import { sendMessageToBackend } from './services/chatApi';
import './styles/App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiBase = process.env.REACT_APP_API_BASE || 'http://localhost:8000';

  const handleSendMessage = async (userMessage) => {
    if (!userMessage.trim()) return;
    const newUserMessage = { role: 'user', content: userMessage, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);
    setError(null);
    try {
      const reply = await sendMessageToBackend(userMessage, apiBase);
      const aiMessage = { role: 'assistant', content: reply, timestamp: new Date().toISOString() };
      setMessages(prev => [...prev, aiMessage]);
    } catch (e) {
      console.error(e);
      setError(e.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => { setMessages([]); setError(null); };

  useEffect(() => {
    const onKey = (e) => { if (e.ctrlKey && e.key.toLowerCase() === 'k') { e.preventDefault(); handleClearChat(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-title">
            <span className="header-icon">🤖</span>
            <h1>Gemini AI Chatbot</h1>
          </div>
          {messages.length > 0 && (
            <button className="clear-button" onClick={handleClearChat}>Clear Chat</button>
          )}
        </div>
      </header>
      <main className="app-main">
        <ChatContainer messages={messages} isLoading={isLoading} error={error} />
        <MessageInput onSendMessage={handleSendMessage} disabled={isLoading} placeholder={isLoading ? 'AI is typing…' : 'Type your message…'} />
      </main>
    </div>
  );
}
export default App;
