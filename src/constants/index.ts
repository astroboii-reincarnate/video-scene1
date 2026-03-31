import { Chat, Files, Calendar, Teams, Search, NewChat, Send, More, Forward, CopyLink, Bookmark, Pin, MoreHorizontal, Emoji, Reply } from '../components/Icons';

export const REACTION_EMOJIS = ['👍', '🎉', '❤️'] as const;

export const NAV_ITEMS = [
  { id: 'chat', Icon: Chat, tooltip: 'Chat' },
  { id: 'teams', Icon: Teams, tooltip: 'Teams' },
  { id: 'calendar', Icon: Calendar, tooltip: 'Calendar' },
  { id: 'files', Icon: Files, tooltip: 'Files' },
] as const;

export const MESSAGE_ACTIONS = [
  { Icon: Emoji, label: 'React', key: 'react' },
  { Icon: Reply, label: 'Reply', key: 'reply' },
  { Icon: Forward, label: 'Forward', key: 'forward' },
  { Icon: CopyLink, label: 'Copy link', key: 'copy' },
  { Icon: Bookmark, label: 'Save this message', key: 'save' },
  { Icon: Pin, label: 'Pin for everyone', key: 'pin' },
  { Icon: MoreHorizontal, label: 'More actions', key: 'more' },
] as const;

export { Search, NewChat, Send, More };
