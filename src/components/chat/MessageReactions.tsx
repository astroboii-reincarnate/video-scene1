import type { Reaction } from '../../types';

interface MessageReactionsProps {
  reactions?: Reaction[];
  currentUserId: string;
  onReact: (emoji: string) => void;
}

export const MessageReactions = ({ reactions, currentUserId, onReact }: MessageReactionsProps) => {
  if (!reactions || reactions.length === 0) return null;

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4,
      marginTop: 4,
    }}>
      {reactions.map((reaction, i) => {
        const hasReacted = reaction.userIds.includes(currentUserId);
        const count = reaction.userIds.length;
        return (
          <button
            key={i}
            onClick={() => onReact(reaction.emoji)}
            title={`${count} reaction${count > 1 ? 's' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              padding: '2px 8px',
              border: `2px solid ${hasReacted ? '#6264A7' : '#e0e0e0'}`,
              borderRadius: 12,
              backgroundColor: hasReacted ? '#e8e8f4' : '#fff',
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            <span>{reaction.emoji}</span>
            <span style={{ color: '#616161', fontSize: 12 }}>{count}</span>
          </button>
        );
      })}
    </div>
  );
};
