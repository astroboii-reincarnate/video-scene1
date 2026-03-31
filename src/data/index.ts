import type { User, Group, MessagesMap } from '../types';

import calvinLaiPhoto from '../assets/photos/calvin_lai.jpg';
import clarenceCaiPhoto from '../assets/photos/clarence_cai.jpg';
import eugenePhoto from '../assets/photos/eugene.jpg';
import mokChuanHaoPhoto from '../assets/photos/mok_chuan_hao.jpg';
import shemPhoto from '../assets/photos/shem.jpg';
import benjaminPhoto from '../assets/photos/benjamin.jpg';
import pengHweePhoto from '../assets/photos/peng_hwee.jpg';
import cytecLogo from '../assets/groups/cytec.png';
import dccomLogo from '../assets/groups/dccom.png';
import aiLogo from '../assets/groups/AI.jpg';

export const users: User[] = [
  { id: 'u1', name: 'Clarence Cai (Defence Cyber Chief)', initials: 'CC', status: 'online', photo: clarenceCaiPhoto },
  { id: 'u2', name: 'Eugene Chiang', initials: 'EC', status: 'offline', photo: eugenePhoto },
  { id: 'u3', name: 'Mok Chuan-Hao (Commander CDG)', initials: 'MC', status: 'online', photo: mokChuanHaoPhoto },
  { id: 'u4', name: 'Calvin Lai', initials: 'CL', status: 'online', photo: calvinLaiPhoto },
  { id: 'u5', name: 'Benjamin Lim (Commander CPG)', initials: 'BL', status: 'online', photo: benjaminPhoto },
  { id: 'u6', name: 'Shaun Chia (Commander CTG)', initials: 'SC', status: 'online' },
  { id: 'u7', name: 'Andrew Lee (Director, Cyber Staff Office)', initials: 'AL', status: 'online' },
  { id: 'u8', name: 'Sng Peng Hwee', initials: 'SP', status: 'online', photo: pengHweePhoto },
];

export const groups: Group[] = [
  { id: 'g1', name: 'Defence Cyber Command Core', initials: 'DC', memberCount: 6, photo: dccomLogo },
  { id: 'g2', name: 'CyTEC Staff', initials: 'CS', memberCount: 37, photo: cytecLogo },
  { id: 'g3', name: 'CyTEC AI Chat', initials: 'CA', memberCount: 15, photo: aiLogo },
  { id: 'g4', name: 'CyTEC Branch Heads', initials: 'BH', memberCount: 5 },
];

export const currentUser: User = { 
  id: 'me', 
  name: 'Shem (Hd CyTEC)', 
  initials: 'SH', 
  status: 'online', 
  photo: shemPhoto 
};

export const initialMessages: MessagesMap = {
  u1: [
    { id: 1, senderId: 'u1', text: 'Hey Shem!', time: '9:32 AM', reactions: [{ emoji: '👍', userIds: ['me'] }] },
    { id: 2, senderId: 'u1', text: 'We need to start rebranding CyTEC to focus on experimentation and emerging technologies to keep pace with real world threats', time: '9:32 AM' },
    { id: 3, senderId: 'me', text: 'Sure, I\'ll get on it.', time: '9:36 AM' },
    { id: 4, senderId: 'u1', text: 'Thanks', time: '9:37 AM', reactions: [{ emoji: '👍', userIds: ['me'] }, { emoji: '🎉', userIds: ['me', 'u2'] }] },
  ],
  u2: [
    { id: 1, senderId: 'me', text: 'The client meeting is rescheduled to 3 PM tomorrow.', time: 'Yesterday' },
    { id: 2, senderId: 'u2', text: 'Got it, thanks for letting me know! :tada:', time: 'Yesterday' },
    { id: 3, senderId: 'me', text: 'No problem. Can you prepare the technical briefing slides?', time: 'Yesterday', reactions: [{ emoji: '❤️', userIds: ['u2'] }] },
  ],
  u3: [
    { id: 1, senderId: 'u3', text: 'API endpoints are ready for the CDG dashboard :tada:', time: '11:00 AM', reactions: [{ emoji: '🎉', userIds: ['me', 'u4'] }] },
    { id: 2, senderId: 'me', text: 'Awesome! I will test them this afternoon.', time: '11:05 AM' },
    { id: 3, senderId: 'u3', text: 'Excited to see the new AI projects :thumbs_up:', time: '11:06 AM' },
  ],
  u4: [
    { id: 1, senderId: 'u4', text: 'What do you think of the red teams icon?', time: '4:32 PM' },
    { id: 2, senderId: 'me', text: 'Looks much better :thumbsup:', time: '4:32 PM', reactions: [{ emoji: '👍', userIds: ['u4'] }] },
    { id: 3, senderId: 'me', text: 'I want to see the new coin draft by Monday', time: '4:33 PM' },
  ],
  g1: [
    { id: 1, senderId: 'u1', text: 'Hi all.\n\nAI is now the new reality of the expertise, landscape and architecture for all our service men and women in Defence Cyber Command. The advent of rapid, self-directed threats driven by agentic AI has drastically lowered the barrier to entry for malicious actors. Today, our adversaries can operate with a scale, velocity, and sophistication that outpaces conventional defense mechanisms.\n\nTo maintain our decisive operational edge, we cannot merely react to these advancements: we must continuously adapt, anticipate, and out-innovate the threats directed at us.\n\nAs a part of this change, we will have to rename and reposition CyTEC from the Cyber Defence Test and Evaluation Centre to the **Cyber Defence Test and Experimentation Centre**\n\nUnder this new mandate, CyTEC will serve as a hub for the development of agentic AI workflows to transform security operations and leverage the best of what technology has to offer and apply it to more of the traditional cyber operations that we go through in order to continue securing critical infrastructure', time: '9:00 AM' },
  ],
  g2: [],
  g3: [
    { id: 1, senderId: 'u4', text: 'Reminder: Office closed next Monday for the holiday! :celebrate:', time: 'Wednesday', reactions: [{ emoji: '🎉', userIds: ['u1', 'me', 'u2', 'u3'] }] },
    { id: 2, senderId: 'u1', text: 'Thanks Calvin! Perfect timing for a long weekend.', time: 'Wednesday' },
    { id: 3, senderId: 'u2', text: 'Anyone know if the cafeteria will be open on Friday?', time: 'Thursday' },
    { id: 4, senderId: 'u3', text: 'Yes, I checked - they are open normal hours on Friday.', time: 'Thursday', reactions: [{ emoji: '👍', userIds: ['u2'] }] },
  ],
};
