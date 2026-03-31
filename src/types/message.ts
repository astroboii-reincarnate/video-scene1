export interface Reaction {
  emoji: string;
  userIds: string[];
}

export interface ReplyReference {
  senderId: string;
  text: string;
}

export interface Message {
  id: number;
  senderId: string;
  text: string;
  time: string;
  reactions?: Reaction[];
  replyTo?: ReplyReference;
  forwarded?: boolean;
}

export type MessagesMap = Record<string, Message[]>;
