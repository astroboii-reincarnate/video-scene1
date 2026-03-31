import { useState, useRef, useEffect } from 'react';
import { Avatar } from '../ui';
import { renderMarkdown } from '../../utils';
import { MESSAGE_ACTIONS } from '../../constants';
import { MessageReactions } from './MessageReactions';
import { ReactionPicker } from './ReactionPicker';
import { useChatContext } from '../../context';
import type { Message, User } from '../../types';

interface MessageItemProps {
  message: Message;
  sender: User;
  isMe: boolean;
  onReply: (msg: Message) => void;
  onForward: (msg: Message) => void;
  onReact: (emoji: string) => void;
}

export const MessageItem = ({ message, sender, isMe, onReply, onForward, onReact }: MessageItemProps) => {
  const [showReactionPicker, setShowReactionPicker] = useState(false);
  const [isHoveredState, setIsHovered] = useState(false);
  const [toolbarPosition, setToolbarPosition] = useState<'top' | 'bottom'>('top');
  const messageRef = useRef<HTMLDivElement>(null);
  const { hoveredMessageId } = useChatContext();
  
  const isHovered = hoveredMessageId !== null ? hoveredMessageId === message.id : isHoveredState;

  useEffect(() => {
    const checkVisibility = () => {
      if (!messageRef.current) return;
      const rect = messageRef.current.getBoundingClientRect();
      const toolbarHeight = 32;
      const isTopVisible = rect.top >= toolbarHeight;
      setToolbarPosition(isTopVisible ? 'top' : 'bottom');
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, true);
    window.addEventListener('resize', checkVisibility);
    
    return () => {
      window.removeEventListener('scroll', checkVisibility, true);
      window.removeEventListener('resize', checkVisibility);
    };
  }, []);

  const replySender = message.replyTo ? sender : null;

  return (
    <div
      className="message-row"
      style={{
        display: 'flex',
        gap: 12,
        flexDirection: isMe ? 'row-reverse' : 'row',
      }}
    >
<div style={{ transform: 'translateY(4px)' }}>
        <Avatar initials={sender.initials} size={40} photo={sender.photo} />
      </div>
       <div style={{
         maxWidth: '60%',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          alignItems: isMe ? 'flex-end' : 'flex-start',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexDirection: isMe ? 'row-reverse' : 'row',
          }}>
            <span style={{ fontSize: 21, fontWeight: 600, color: '#242424', lineHeight: 1.2 }}>{sender.name}</span>
            <span style={{ fontSize: 12, color: '#9e9e9e', lineHeight: 1.2 }}>{message.time}</span>
         </div>
        <div 
          ref={messageRef}
          style={{ position: 'relative', paddingTop: toolbarPosition === 'top' ? 28 : 0, paddingBottom: toolbarPosition === 'bottom' ? 32 : 0 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div style={{
            backgroundColor: isMe ? '#6264A7' : '#f0f0f0',
             borderRadius: 8,
            overflow: 'hidden',
            marginTop: toolbarPosition === 'top' ? -28 : 0,
            marginBottom: toolbarPosition === 'bottom' ? -28 : 0,
          }}>
            {message.replyTo && replySender && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                backgroundColor: isMe ? 'rgba(0,0,0,0.15)' : '#e0e0e0',
                borderLeft: `3px solid ${isMe ? 'rgba(255,255,255,0.5)' : '#6264A7'}`,
              }}>
                <span style={{ fontSize: 20, fontWeight: 600, color: isMe ? 'rgba(255,255,255,0.9)' : '#6264A7', lineHeight: 1.2 }}>
                  {replySender.name}
                </span>
                 <span style={{
                  fontSize: 13,
                  color: isMe ? 'rgba(255,255,255,0.75)' : '#616161',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  maxWidth: 200,
                  lineHeight: 1.2,
                }}>
                  {message.replyTo.text}{message.replyTo.text.length >= 80 ? '...' : ''}
                </span>
              </div>
            )}
              <div style={{
                padding: '15px 21px',
                color: isMe ? '#fff' : '#242424',
                fontSize: 21,
                lineHeight: 1.4,
                whiteSpace: 'pre-wrap',
              }}>
              {renderMarkdown(message.text).map((part, i) => {
                if (typeof part === 'string') return part;
                return <strong key={i}>{part.content}</strong>;
              })}
            </div>
          </div>
          <MessageReactions
            reactions={message.reactions}
            currentUserId="me"
            onReact={onReact}
          />
             <div className="message-actions" style={{ opacity: isHovered ? 1 : 0, transition: 'opacity 0.15s' }}>
             <div style={{
                position: 'absolute',
                top: toolbarPosition === 'top' ? 0 : 'auto',
                bottom: toolbarPosition === 'bottom' ? 0 : 'auto',
                right: -4,
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#fff',
                borderRadius: 4,
                boxShadow: '0 2px 8px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.08)',
                padding: '2px 4px',
                zIndex: 10,
              }}>
               {showReactionPicker && (
                 <ReactionPicker
                   onSelect={onReact}
                   onClose={() => setShowReactionPicker(false)}
                 />
               )}
               {MESSAGE_ACTIONS.map(({ Icon, label, key }) => (
                 <button
                   key={key}
                   onClick={() => {
                     if (key === 'react') setShowReactionPicker(!showReactionPicker);
                     else if (key === 'reply') onReply(message);
                     else if (key === 'forward') onForward(message);
                   }}
                   title={label}
                   style={{
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'center',
                      width: 28,
                      height: 28,
                     border: 'none',
                     backgroundColor: 'transparent',
                     cursor: 'pointer',
                     color: '#424242',
                     borderRadius: 6,
                   }}
                   onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f0f0'}
                   onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                 >
                   <Icon />
                 </button>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
