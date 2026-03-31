import { useMemo } from 'react';
import type { Chat } from '../types';
import { useChatContext, useUserContext } from '../context';

export const useForward = () => {
  const { forwardModal, openForwardModal, closeForwardModal, forwardToMultiple, selectedChat } = useChatContext();
  const { groups, users } = useUserContext();

  const handleForward = (targets: Chat[]) => {
    if (!forwardModal.message) return;
    forwardToMultiple(
      targets.map((t) => t.id),
      forwardModal.message
    );
    closeForwardModal();
  };

  const forwardTargets = useMemo(
    () => [...groups, ...users].filter((t) => t.id !== selectedChat?.id),
    [groups, users, selectedChat?.id]
  );

  return {
    forwardModal,
    openForward: openForwardModal,
    closeForward: closeForwardModal,
    handleForward,
    forwardTargets,
  };
};
