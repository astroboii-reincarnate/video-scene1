import { ChatArea } from '../chat/ChatArea';
import { EmptyState } from '../chat/EmptyState';
import { useChatContext } from '../../context';

export const MainContent = () => {
  const { selectedChat } = useChatContext();

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#fff',
    }}>
      {selectedChat ? <ChatArea /> : <EmptyState />}
    </div>
  );
};
