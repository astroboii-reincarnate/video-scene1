import { useState, useMemo } from 'react';
import { useUserContext, useChatContext } from '../context';

export const useChat = () => {
  const { selectedChat, selectChat } = useChatContext();
  const { users, groups } = useUserContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'groups' | 'dm'>('groups');

  const filteredUsers = useMemo(() => {
    return users.filter((u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  const filteredGroups = useMemo(() => {
    return groups.filter((g) =>
      g.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [groups, searchQuery]);

  const lastMessage = (chatId: string) => {
    const { messages } = useChatContext();
    const chatMessages = messages[chatId];
    if (!chatMessages || chatMessages.length === 0) return 'No messages yet';
    return chatMessages[chatMessages.length - 1]?.text.substring(0, 30) + '...';
  };

  return {
    selectedChat,
    selectChat,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
    filteredUsers,
    filteredGroups,
    lastMessage,
  };
};
