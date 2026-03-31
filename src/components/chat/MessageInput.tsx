import { useState, type KeyboardEvent } from 'react';
import { Send } from '../../constants';
import type { Message, User } from '../../types';
import { useChatContext } from '../../context';

interface MessageInputProps {
  replyingTo: Message | null;
  onCancelReply: () => void;
  onSend: (text: string) => void;
  getSenderInfo: (id: string) => User;
}

export const MessageInput = ({ replyingTo, onCancelReply, onSend, getSenderInfo }: MessageInputProps) => {
  const [inputText, setInputText] = useState('');
  const { selectedChat } = useChatContext();

  const handleSend = () => {
    if (!inputText.trim() || !selectedChat) return;
    onSend(inputText.trim());
    setInputText('');
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      padding: '12px 20px',
      borderTop: '1px solid #e0e0e0',
      backgroundColor: '#fff',
    }}>
      {replyingTo && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 14px',
          marginBottom: 10,
          backgroundColor: '#f0f0f0',
          borderRadius: 6,
          borderLeft: '3px solid #6264A7',
        }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 20, fontWeight: 600, color: '#6264A7' }}>
              Replying to {getSenderInfo(replyingTo.senderId).name}
            </div>
            <div style={{ fontSize: 20, color: '#616161', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {replyingTo.text.substring(0, 60)}...
            </div>
          </div>
          <button
            onClick={onCancelReply}
            style={{
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: '#757575',
              fontSize: 20,
              padding: 4,
            }}
          >
            ×
          </button>
        </div>
      )}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#f5f5f5',
        borderRadius: 6,
        border: '1px solid #e0e0e0',
      }}>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={replyingTo ? 'Reply...' : 'Type a new message'}
          rows={1}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            padding: '12px 16px',
            fontSize: 21,
            resize: 'none',
            backgroundColor: 'transparent',
            fontFamily: 'inherit',
            lineHeight: 1.4,
          }}
        />
        <button
          onClick={handleSend}
          disabled={!inputText.trim()}
          style={{
            padding: '8px 16px',
            marginRight: 8,
            border: 'none',
            borderRadius: 6,
            backgroundColor: inputText.trim() ? '#6264A7' : '#e0e0e0',
            color: inputText.trim() ? '#fff' : '#9e9e9e',
            cursor: inputText.trim() ? 'pointer' : 'default',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontWeight: 500,
            fontSize: 21,
          }}
        >
          Send
          <Send />
        </button>
      </div>
    </div>
  );
};
