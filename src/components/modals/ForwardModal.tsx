import { useState } from 'react';
import { Avatar } from '../ui';
import type { Chat } from '../../types';

interface ForwardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onForward: (targets: Chat[]) => void;
  targets: Chat[];
  selectedTargetIds?: Set<string>;
  forwardButtonScale?: number;
}

  const CheckIcon = ({ checked }: { checked: boolean }) => (
  <div style={{
    width: 20,
    height: 20,
    borderRadius: 4,
    border: `2px solid ${checked ? '#6264A7' : '#c4c4c4'}`,
    backgroundColor: checked ? '#6264A7' : 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }}>
    {checked && (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    )}
  </div>
);

export const ForwardModal = ({ isOpen, onClose, onForward, targets, selectedTargetIds, forwardButtonScale = 1 }: ForwardModalProps) => {
  const [selectedTargetsInternal, setSelectedTargets] = useState<Set<string>>(new Set());
  
  const selectedTargets = selectedTargetIds ?? selectedTargetsInternal;
  
  const toggleTarget = (target: Chat) => {
    if (selectedTargetIds !== undefined) return;
    setSelectedTargets((prev) => {
      const next = new Set(prev);
      if (next.has(target.id)) {
        next.delete(target.id);
      } else {
        next.add(target.id);
      }
      return next;
    });
  };

  const handleForward = () => {
    const selected = targets.filter((t) => selectedTargets.has(t.id));
    if (selected.length > 0) {
      onForward(selected);
      setSelectedTargets(new Set());
    }
  };

  const handleClose = () => {
    setSelectedTargets(new Set());
    onClose();
  };

  if (!isOpen) return null;

  const hasSelection = selectedTargets.size > 0;

  return (
    <div
      className="forward-modal-overlay"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={handleClose}
    >
      <div
        className="modal-content"
        style={{
          backgroundColor: '#fff',
          borderRadius: 12,
          width: 552,
          maxHeight: 644,
          boxShadow: '0 6px 24px rgba(0,0,0,0.2)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          padding: '23px 28px',
          borderBottom: '1px solid #e0e0e0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{ fontWeight: 600, fontSize: 21 }}>Forward to...</span>
          <button
            onClick={handleClose}
            style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: 28, color: '#757575' }}
          >
            ×
          </button>
        </div>
        <div style={{ maxHeight: 414, overflowY: 'auto' }}>
          {targets.map((target) => {
            const isSelected = selectedTargets.has(target.id);
            return (
              <div
                key={target.id}
                className="forward-target-item"
                onClick={() => toggleTarget(target)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 28px',
                  cursor: 'pointer',
                  backgroundColor: isSelected ? '#e8e8f4' : 'transparent',
                }}
              >
                <CheckIcon checked={isSelected} />
                <div style={{ transform: target.photo ? 'translateY(8px)' : undefined }}>
                  <Avatar initials={target.initials} size={41} photo={target.photo} />
                </div>
                <span style={{ fontSize: 16 }}>{target.name}</span>
              </div>
            );
          })}
        </div>
        <div style={{ padding: 18, borderTop: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 16, color: '#616161' }}>
            {selectedTargets.size > 0 ? `${selectedTargets.size} selected` : 'Select chats to forward to'}
          </span>
          <div style={{ display: 'flex', gap: 14 }}>
            <button
              onClick={handleClose}
              style={{ padding: '9px 18px', border: '1px solid #e0e0e0', borderRadius: 6, background: '#fff', cursor: 'pointer', fontSize: 16 }}
            >
              Cancel
            </button>
            <button
              onClick={handleForward}
              disabled={!hasSelection}
              style={{
                padding: '9px 18px',
                border: 'none',
                borderRadius: 6,
                background: hasSelection ? '#6264A7' : '#e0e0e0',
                color: hasSelection ? '#fff' : '#9e9e9e',
                cursor: hasSelection ? 'pointer' : 'default',
                transform: `scale(${forwardButtonScale})`,
                transformOrigin: 'center center',
                fontSize: 16,
              }}
            >
              Forward{selectedTargets.size > 1 ? ` (${selectedTargets.size})` : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
