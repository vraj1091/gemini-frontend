import React, { useEffect, useRef } from 'react';
import Message from './Message';
import LoadingMessage from './LoadingMessage';

const ChatContainer = ({ messages, isLoading, error }) => {
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading && !error) {
    return (
      <div className="chat-container"> 
        <div className="empty-state">
          <div className="empty-state-icon">💬</div>
          <h3>Welcome to Gemini AI Chatbot</h3>
          <p>Start chatting by typing below.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-container"> 
      <div className="messages">
        {messages.map((m, i) => (
          <Message key={`${m.timestamp}-${i}`} message={m} isLatest={i === messages.length - 1} />
        ))}
        {isLoading && <LoadingMessage />}
        {error && (
          <div className="error-message"> 
            <div className="error-icon">⚠️</div>
            <div className="error-text">{error}</div>
          </div>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
};
export default ChatContainer;
