export const EmptyState = () => (
  <div style={{
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: 24,
    color: '#757575',
  }}>
    <div style={{ fontSize: 80, opacity: 0.3 }}>
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    </div>
    <div style={{ fontSize: 18, fontWeight: 500 }}>Select a chat to start messaging</div>
    <div style={{ fontSize: 14 }}>Choose from your existing conversations or start a new one</div>
  </div>
);
