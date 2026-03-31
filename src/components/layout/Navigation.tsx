import { NAV_ITEMS } from '../../constants';

interface NavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export const Navigation = ({ activeView, onViewChange }: NavigationProps) => {
  return (
    <div style={{
      width: 68,
      backgroundColor: '#292929',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '12px 0',
    }}>
      {NAV_ITEMS.map(({ id, Icon, tooltip }) => (
        <button
          key={id}
          onClick={() => onViewChange(id)}
          style={{
            width: 68,
            height: 68,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: activeView === id ? '#3d3d3d' : 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: activeView === id ? '#fff' : '#b3b3b3',
            position: 'relative',
          }}
          title={tooltip}
        >
          {activeView === id && (
            <div style={{
              position: 'absolute',
              left: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 3,
              height: 32,
              backgroundColor: '#6264A7',
              borderRadius: '0 3px 3px 0',
            }} />
          )}
          <Icon />
        </button>
      ))}
    </div>
  );
};
