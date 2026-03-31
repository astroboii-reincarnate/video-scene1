import { useRef, useLayoutEffect } from 'react';
import { Avatar } from '../ui';
import { More } from '../../constants';
import { useChatContext, useUserContext } from '../../context';
import { useMessages, useReply, useForward } from '../../hooks';
import { MessageItem } from './MessageItem';
import { MessageInput } from './MessageInput';
import { TypingIndicator } from './TypingIndicator';
import { isUser } from '../../types';

export const ChatArea = () => {
  const { selectedChat, addReaction, typingUsers } = useChatContext();
  const { getUserById } = useUserContext();
  const { messages } = useMessages(selectedChat?.id ?? null);
  const { replyingTo, handleReply, cancelReply, sendReply } = useReply(selectedChat?.id ?? null);
  const { openForward } = useForward();
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  });

  if (!selectedChat) return null;

  const currentChatTyping = typingUsers.find((t) => t.chatId === selectedChat.id);
  const typingUserIds = currentChatTyping?.userIds ?? [];
  const typingUserNames = typingUserIds
    .slice(0, 3)
    .map((id) => getUserById(id).name.split(' ')[0])
    .join(', ');
  const hasMultipleTyping = typingUserIds.length > 1;

  return (
    <>
      <div style={{
        height: 64,
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        borderBottom: '1px solid #e0e0e0',
        backgroundColor: '#fff',
      }}>
        <div style={{ transform: 'translateY(8px)' }}>
          <Avatar
            initials={selectedChat.initials}
            size={40}
            status={isUser(selectedChat) ? selectedChat.status : null}
            photo={selectedChat.photo}
          />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontWeight: 600, fontSize: 24, color: '#242424', lineHeight: 1.2 }}>{selectedChat.name}</div>
          {isUser(selectedChat) && selectedChat.status && (
            <div style={{ fontSize: 20, color: '#616161', lineHeight: 1.2 }}>
              {selectedChat.status === 'online'
                ? 'Available'
                : selectedChat.status === 'away'
                ? 'Away'
                : 'Offline'}
            </div>
          )}
          {'memberCount' in selectedChat && (
            <div style={{ fontSize: 20, color: '#616161', lineHeight: 1.2 }}>{selectedChat.memberCount} members</div>
          )}
        </div>
        <button style={{
          padding: 8,
          border: 'none',
          backgroundColor: 'transparent',
          cursor: 'pointer',
          color: '#616161',
        }}>
          <More />
        </button>
      </div>

      <div ref={messagesContainerRef} style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}>
        {messages.map((msg) => (
          <MessageItem
            key={msg.id}
            message={msg}
            sender={getUserById(msg.senderId)}
            isMe={msg.senderId === 'me'}
            onReply={handleReply}
            onForward={openForward}
            onReact={(emoji) => addReaction(selectedChat.id, msg.id, emoji)}
          />
        ))}
      </div>

      {typingUserIds.length > 0 && (
        <div style={{
          padding: '8px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <TypingIndicator />
          <span style={{ fontSize: 20, color: '#616161' }}>
            {typingUserNames}
            {hasMultipleTyping ? ' are' : ' is'} typing
          </span>
        </div>
      )}

      <MessageInput
        replyingTo={replyingTo}
        onCancelReply={cancelReply}
        onSend={sendReply}
        getSenderInfo={getUserById}
      />
    </>
  );
};
