import React from 'react';
const Message = ({ message, isLatest }) => {
  const format = (text) => text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .split('\n').map(s => s.trim()).join('<br>');
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <div className={`message ${message.role} ${isLatest ? 'latest' : ''}`}>
      <div className="message-avatar">{message.role === 'user' ? '👤' : '🤖'}</div>
      <div className="message-content">
        <div className="message-header"><span className="message-sender">{message.role === 'user' ? 'You' : 'AI Assistant'}</span><span className="message-time">{time}</span></div>
        <div className="message-text" dangerouslySetInnerHTML={{ __html: format(message.content) }} />
      </div>
    </div>
  );
};
export default Message;
