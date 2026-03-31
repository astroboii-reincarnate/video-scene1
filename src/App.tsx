import { useState } from 'react';
import { Navigation, Sidebar, MainContent } from './components/layout';
import { ForwardModal } from './components/modals';
import { Providers } from './context';
import { useForward } from './hooks';

const AppContent = () => {
  const [activeView, setActiveView] = useState('chat');
  const { forwardModal, closeForward, handleForward, forwardTargets } = useForward();

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '100%',
      minWidth: '1024px',
    }}>
      <Navigation activeView={activeView} onViewChange={setActiveView} />
      <Sidebar />
      <MainContent />
      <ForwardModal
        isOpen={forwardModal.isOpen}
        onClose={closeForward}
        onForward={handleForward}
        targets={forwardTargets}
      />
    </div>
  );
};

const App = () => (
  <Providers>
    <AppContent />
  </Providers>
);

export default App;
