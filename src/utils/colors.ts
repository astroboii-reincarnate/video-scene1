export const COLORS = ['#E74C3C', '#3498DB', '#27AE60', '#9B59B6', '#F39C12', '#1ABC9C', '#E67E22', '#34495E'] as const;

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'online':
      return '#6BB700';
    case 'away':
      return '#FFAA00';
    default:
      return '#C4C4C4';
  }
};

export const getAvatarColor = (initials: string): string => {
  let hash = 0;
  for (let i = 0; i < initials.length; i++) {
    hash = initials.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORS[Math.abs(hash) % COLORS.length] ?? COLORS[0]!;
};
