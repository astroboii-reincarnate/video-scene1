import { getAvatarColor, getStatusColor } from '../../utils';
import type { Status } from '../../types';

interface AvatarProps {
  initials: string;
  size?: number;
  status?: Status | null;
  photo?: string;
}

export const Avatar = ({ initials, size = 40, status = null, photo }: AvatarProps) => {
  const bgColor = getAvatarColor(initials);
  const fontSize = size * 0.4;

  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      {photo ? (
        <img
          src={photo}
          alt={initials}
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            objectFit: 'cover',
          }}
        />
      ) : (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            backgroundColor: bgColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 600,
            fontSize,
          }}
        >
          {initials}
        </div>
      )}
      {status && (
        <div
          style={{
            position: 'absolute',
            bottom: photo ? 16 : 0,
            right: 0,
            width: size * 0.3,
            height: size * 0.3,
            borderRadius: '50%',
            backgroundColor: getStatusColor(status),
            border: '3px solid #fff',
          }}
        />
      )}
    </div>
  );
};
