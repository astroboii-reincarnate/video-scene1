import { REACTION_EMOJIS } from '../../constants';

interface ReactionPickerProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

export const ReactionPicker = ({ onSelect, onClose }: ReactionPickerProps) => (
  <div style={{
    position: 'absolute',
    top: -45,
    left: 0,
    display: 'flex',
    gap: 6,
    backgroundColor: '#fff',
    borderRadius: 20,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.08)',
    padding: '6px 12px',
    zIndex: 20,
  }}>
    {REACTION_EMOJIS.map((emoji) => (
      <button
        key={emoji}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(emoji);
          onClose();
        }}
        style={{
          width: 36,
          height: 36,
          border: 'none',
          backgroundColor: 'transparent',
          cursor: 'pointer',
          fontSize: 20,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f0f0'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        {emoji}
      </button>
    ))}
  </div>
);
