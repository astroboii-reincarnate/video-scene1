import { useState } from 'react';
import { Avatar } from '../ui';
import { Search, NewChat } from '../../constants';
import { useUserContext, useChatContext } from '../../context';
import { isUser, isGroup } from '../../types';
import type { Chat } from '../../types';

export const Sidebar = () => {
  const { currentUser, users, groups } = useUserContext();
  const { selectedChat, selectChat, messages } = useChatContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'groups' | 'dm'>('groups');

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGroups = groups.filter((g) =>
    g.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getLastMessage = (chatId: string) => {
    const chatMessages = messages[chatId];
    if (!chatMessages || chatMessages.length === 0) return 'No messages yet';
    const lastMsg = chatMessages[chatMessages.length - 1];
    return lastMsg?.text.substring(0, 30) + '...';
  };

  const renderChatItem = (chat: Chat) => {
    const isSelected = selectedChat?.id === chat.id;
    return (
      <div
        key={chat.id}
        onClick={() => selectChat(chat)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '12px 18px',
          cursor: 'pointer',
          backgroundColor: isSelected ? '#e8e8f4' : 'transparent',
          borderLeft: isSelected ? '3px solid #6264A7' : '3px solid transparent',
        }}
        onMouseEnter={(e) => {
          if (!isSelected) {
            e.currentTarget.style.backgroundColor = '#ebebeb';
          }
        }}
        onMouseLeave={(e) => {
          if (!isSelected) {
            e.currentTarget.style.backgroundColor = 'transparent';
          }
        }}
      >
        <div style={{ transform: 'translateY(8px)' }}>
          <Avatar
            initials={chat.initials}
            size={40}
            status={isUser(chat) ? chat.status : null}
            photo={chat.photo}
          />
        </div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: chat.photo ? 0 : 11 }}>
          <div style={{ fontWeight: 500, fontSize: 22, color: '#242424', lineHeight: 1.2 }}>{chat.name}</div>
          <div style={{ fontSize: 20, color: '#757575', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', lineHeight: 1.2 }}>
            {isGroup(chat)
              ? `${chat.memberCount} members`
              : getLastMessage(chat.id)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{
      width: 320,
      backgroundColor: '#f5f5f5',
      borderRight: '1px solid #e0e0e0',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        padding: '12px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        borderBottom: '1px solid #e0e0e0',
      }}>
        <div style={{ transform: 'translateY(8px)' }}>
          <Avatar
            initials={currentUser.initials}
            size={40}
            status={currentUser.status}
            photo={currentUser.photo}
          />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontWeight: 600, fontSize: 22, color: '#242424', lineHeight: 1.2 }}>{currentUser.name}</div>
          <div style={{ fontSize: 20, color: '#616161', lineHeight: 1.2 }}>Available</div>
        </div>
      </div>

      <div style={{ padding: '12px 18px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#fff',
          border: '1px solid #e0e0e0',
          borderRadius: 6,
          padding: '8px 12px',
          gap: 12,
        }}>
          <span style={{ color: '#757575', display: 'flex', alignItems: 'center' }}>
            <Search />
          </span>
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              flex: 1,
              fontSize: 21,
              backgroundColor: 'transparent',
            }}
          />
        </div>
      </div>

      <div style={{
        display: 'flex',
        borderBottom: '1px solid #e0e0e0',
      }}>
          <button
          onClick={() => setActiveTab('groups')}
          style={{
            flex: 1,
            padding: 12,
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            fontSize: 21,
            fontWeight: 500,
            color: activeTab === 'groups' ? '#6264A7' : '#616161',
            borderBottom: activeTab === 'groups' ? '3px solid #6264A7' : '3px solid transparent',
          }}
        >
          Teams
        </button>
        <button
          onClick={() => setActiveTab('dm')}
          style={{
            flex: 1,
            padding: 12,
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            fontSize: 21,
            fontWeight: 500,
            color: activeTab === 'dm' ? '#6264A7' : '#616161',
            borderBottom: activeTab === 'dm' ? '3px solid #6264A7' : '3px solid transparent',
          }}
        >
          Chat
        </button>
      </div>

      <div style={{ padding: '12px 24px' }}>
        <button style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '12px 18px',
          border: 'none',
          backgroundColor: 'transparent',
          cursor: 'pointer',
          fontSize: 21,
          color: '#6264A7',
          fontWeight: 500,
          lineHeight: 1,
        }}>
          <span style={{ display: 'flex', alignItems: 'center' }}><NewChat /></span>
          <span>New chat</span>
        </button>
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto',
      }}>
        {activeTab === 'groups'
          ? filteredGroups.map(renderChatItem)
          : filteredUsers.map(renderChatItem)}
      </div>
    </div>
  );
};
