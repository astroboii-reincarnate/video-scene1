import { useState, useCallback } from 'react';
import type { Message } from '../types';
import { useChatContext } from '../context';

export const useReply = (chatId: string | null) => {
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const { sendMessage } = useChatContext();

  const handleReply = useCallback((msg: Message) => {
    setReplyingTo(msg);
  }, []);

  const cancelReply = useCallback(() => {
    setReplyingTo(null);
  }, []);

  const sendReply = useCallback((text: string) => {
    if (!chatId) return;
    sendMessage(chatId, text, replyingTo ?? undefined);
    setReplyingTo(null);
  }, [chatId, sendMessage, replyingTo]);

  return {
    replyingTo,
    handleReply,
    cancelReply,
    sendReply,
  };
};
