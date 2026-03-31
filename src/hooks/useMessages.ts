import { useMemo } from 'react';
import { useUserContext, useChatContext } from '../context';

export const useMessages = (chatId: string | null) => {
  const { messages } = useChatContext();
  const { getUserById } = useUserContext();

  const chatMessages = useMemo(() => {
    if (!chatId) return [];
    return messages[chatId] ?? [];
  }, [messages, chatId]);

  return {
    messages: chatMessages,
    getUserById,
  };
};
