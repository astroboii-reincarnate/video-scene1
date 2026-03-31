import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from 'react';
import type { User, Group, Chat, MessagesMap, Message } from '../types';
import { users, groups, currentUser, initialMessages } from '../data';

interface ForwardModalState {
  isOpen: boolean;
  message: Message | null;
}

export interface TypingState {
  chatId: string;
  userIds: string[];
}

interface UserContextValue {
  currentUser: User;
  users: User[];
  groups: Group[];
  getUserById: (id: string) => User;
}

interface ChatContextValue {
  selectedChat: Chat | null;
  messages: MessagesMap;
  typingUsers: TypingState[];
  selectChat: (chat: Chat | null) => void;
  sendMessage: (chatId: string, text: string, replyTo?: Message) => void;
  addReaction: (chatId: string, messageId: number, emoji: string) => void;
  forwardMessage: (targetId: string, message: Message) => void;
  forwardToMultiple: (targetIds: string[], message: Message) => void;
  forwardModal: ForwardModalState;
  openForwardModal: (message: Message) => void;
  closeForwardModal: () => void;
  hoveredMessageId: number | null;
}

export interface InitialState {
  selectedChat?: Chat | null;
  messages?: MessagesMap;
  forwardModal?: ForwardModalState;
  currentUser?: User;
  typingUsers?: TypingState[];
  hoveredMessageId?: number | null;
}

const UserContext = createContext<UserContextValue | null>(null);
const ChatContext = createContext<ChatContextValue | null>(null);

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUserContext must be used within UserProvider');
  return context;
};

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChatContext must be used within ChatProvider');
  return context;
};

interface ProvidersProps {
  children: ReactNode;
  initialState?: InitialState;
  readOnly?: boolean;
}

export const Providers = ({ children, initialState, readOnly = false }: ProvidersProps) => {
  const [selectedChatState, setSelectedChat] = useState<Chat | null>(initialState?.selectedChat ?? null);
  const [messagesState, setMessages] = useState<MessagesMap>(initialState?.messages ?? initialMessages);
  const [forwardModalState, setForwardModal] = useState<ForwardModalState>(
    initialState?.forwardModal ?? { isOpen: false, message: null }
  );
  
  const selectedChat = initialState?.selectedChat ?? selectedChatState;
  const messages = initialState?.messages ?? messagesState;
  const forwardModal = initialState?.forwardModal ?? forwardModalState;
  const effectiveCurrentUser = initialState?.currentUser ?? currentUser;
  const typingUsers = initialState?.typingUsers ?? [];
  const hoveredMessageId = initialState?.hoveredMessageId ?? null;

  const getUserById = useCallback((id: string): User => {
    if (id === 'me') return effectiveCurrentUser;
    return users.find((u) => u.id === id) ?? effectiveCurrentUser;
  }, [effectiveCurrentUser]);

  const selectChat = useCallback((chat: Chat | null) => {
    if (!readOnly) setSelectedChat(chat);
  }, [readOnly]);

  const sendMessage = useCallback((chatId: string, text: string, replyTo?: Message) => {
    if (readOnly) return;
    const newMessage: Message = {
      id: Date.now(),
      senderId: 'me',
      text,
      time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      replyTo: replyTo ? { senderId: replyTo.senderId, text: replyTo.text.substring(0, 80) } : undefined,
    };

    setMessages((prev) => ({
      ...prev,
      [chatId]: [...(prev[chatId] ?? []), newMessage],
    }));
  }, [readOnly]);

  const addReaction = useCallback((chatId: string, messageId: number, emoji: string) => {
    if (readOnly) return;
    setMessages((prev) => {
      const chatMessages = prev[chatId] ?? [];
      const updatedMessages = chatMessages.map((msg) => {
        if (msg.id !== messageId) return msg;

        const reactions = msg.reactions ?? [];
        const existingReaction = reactions.find((r) => r.emoji === emoji);

        if (existingReaction) {
          const hasReacted = existingReaction.userIds.includes(effectiveCurrentUser.id);
          if (hasReacted) {
            const updatedUserIds = existingReaction.userIds.filter((id) => id !== effectiveCurrentUser.id);
            if (updatedUserIds.length === 0) {
              return { ...msg, reactions: reactions.filter((r) => r.emoji !== emoji) };
            }
            return {
              ...msg,
              reactions: reactions.map((r) =>
                r.emoji === emoji ? { ...r, userIds: updatedUserIds } : r
              ),
            };
          } else {
            return {
              ...msg,
              reactions: reactions.map((r) =>
                r.emoji === emoji ? { ...r, userIds: [...r.userIds, effectiveCurrentUser.id] } : r
              ),
            };
          }
        } else {
          return {
            ...msg,
            reactions: [...reactions, { emoji, userIds: [effectiveCurrentUser.id] }],
          };
        }
      });

      return { ...prev, [chatId]: updatedMessages };
    });
  }, [readOnly, effectiveCurrentUser.id]);

  const forwardMessage = useCallback((targetId: string, message: Message) => {
    if (readOnly) return;
    const forwardText = `--- Forwarded ---\n${message.text}`;
    const newMessage: Message = {
      id: Date.now(),
      senderId: 'me',
      text: forwardText,
      time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      forwarded: true,
    };

    setMessages((prev) => ({
      ...prev,
      [targetId]: [...(prev[targetId] ?? []), newMessage],
    }));
  }, [readOnly]);

  const forwardToMultiple = useCallback((targetIds: string[], message: Message) => {
    if (readOnly) return;
    const forwardText = `--- Forwarded ---\n${message.text}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

    setMessages((prev) => {
      const updated = { ...prev };
      targetIds.forEach((targetId, index) => {
        const newMessage: Message = {
          id: Date.now() + index,
          senderId: 'me',
          text: forwardText,
          time: timestamp,
          forwarded: true,
        };
        updated[targetId] = [...(updated[targetId] ?? []), newMessage];
      });
      return updated;
    });
  }, [readOnly]);

  const openForwardModal = useCallback((message: Message) => {
    if (!readOnly) setForwardModal({ isOpen: true, message });
  }, [readOnly]);

  const closeForwardModal = useCallback(() => {
    if (!readOnly) setForwardModal({ isOpen: false, message: null });
  }, [readOnly]);

  const userValue: UserContextValue = useMemo(() => ({
    currentUser: effectiveCurrentUser,
    users,
    groups,
    getUserById,
  }), [effectiveCurrentUser, getUserById]);

  const chatValue: ChatContextValue = useMemo(() => ({
    selectedChat,
    messages,
    typingUsers,
    selectChat,
    sendMessage,
    addReaction,
    forwardMessage,
    forwardToMultiple,
    forwardModal,
    openForwardModal,
    closeForwardModal,
    hoveredMessageId,
  }), [selectedChat, messages, typingUsers, selectChat, sendMessage, addReaction, forwardMessage, forwardToMultiple, forwardModal, openForwardModal, closeForwardModal, hoveredMessageId]);

  return (
    <UserContext.Provider value={userValue}>
      <ChatContext.Provider value={chatValue}>
        {children}
      </ChatContext.Provider>
    </UserContext.Provider>
  );
};
