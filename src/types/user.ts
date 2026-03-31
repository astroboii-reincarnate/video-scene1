export type Status = 'online' | 'away' | 'offline';

export interface User {
  id: string;
  name: string;
  initials: string;
  status?: Status;
  photo?: string;
}
