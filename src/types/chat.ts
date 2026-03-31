import type { User } from './user';

export interface Group {
  id: string;
  name: string;
  initials: string;
  memberCount: number;
  photo?: string;
}

export type Chat = User | Group;

export const isUser = (chat: Chat): chat is User => {
  return 'status' in chat;
};

export const isGroup = (chat: Chat): chat is Group => {
  return 'memberCount' in chat;
};
