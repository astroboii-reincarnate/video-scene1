import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import '../src/styles/index.css';
import { Providers, type InitialState } from '../src/context';
import { Navigation, Sidebar, MainContent } from '../src/components/layout';
import { ForwardModal } from '../src/components/modals';
import { users, groups, currentUser, initialMessages } from '../src/data';
import type { Chat, MessagesMap, Message, TypingState } from '../src/types';
import { TIMELINE, WIPE_DURATION, BUTTON_CLICK_DURATION } from './utils/timeline';

const dccGroup = groups.find((g) => g.id === 'g1')!;
const cytecGroup = groups.find((g) => g.id === 'g2')!;
const dccMessageText = initialMessages['g1']?.[0]?.text ?? '';

const REPLY_USERS = [
  { id: 'u3', name: 'Mok' },
  { id: 'u7', name: 'Andrew' },
  { id: 'u5', name: 'Benjamin' },
  { id: 'u6', name: 'Shaun' },
];

const REPLY_TIMES = [
  TIMELINE.MOK_MESSAGE_START,
  TIMELINE.ANDREW_MESSAGE_START,
  TIMELINE.BENJAMIN_MESSAGE_START,
  TIMELINE.SHAWN_MESSAGE_START,
];

const TYPING_TIMES = [
  TIMELINE.MOK_TYPING_START,
  TIMELINE.ANDREW_TYPING_START,
  TIMELINE.BENJAMIN_TYPING_START,
  TIMELINE.SHAWN_TYPING_START,
];

const getDccState = (frame: number): InitialState => {
  const showClarenceTyping = frame < TIMELINE.CLARENCE_TYPING_DURATION;
  const showClarenceMessage = frame >= TIMELINE.CLARENCE_TYPING_DURATION;
  const showShemTypingInDcc = frame >= TIMELINE.SHEM_TYPING_START && frame < TIMELINE.SHEM_TYPING_START + TIMELINE.SHEM_TYPING_DURATION;
  const showShemMessageInDcc = frame >= TIMELINE.SHEM_MESSAGE_START;
  const showHoverOnClarence = frame >= TIMELINE.HOVER_CLARENCE_MESSAGE_START && frame < TIMELINE.FORWARD_MODAL_OPEN_START;
  
  const dccMessages: Message[] = [];
  
  if (showClarenceMessage) {
    dccMessages.push({
      id: 1,
      senderId: 'u1',
      text: dccMessageText,
      time: '9:00 AM',
      reactions: [],
    });
  }
  
  REPLY_USERS.forEach((user, index) => {
    if (frame >= REPLY_TIMES[index]!) {
      dccMessages.push({
        id: 100 + index,
        senderId: user.id,
        text: '👍',
        time: `9:0${index + 1} AM`,
        reactions: [],
      });
    }
  });
  
  if (showShemMessageInDcc) {
    dccMessages.push({
      id: 105,
      senderId: 'me',
      text: '👍',
      time: '9:04 AM',
      reactions: [],
    });
  }
  
  const typingUsers: TypingState[] = [];
  const currentlyTyping: string[] = [];
  
  if (showClarenceTyping) {
    currentlyTyping.push('u1');
  }
  
  REPLY_USERS.forEach((user, index) => {
    const typingStart = TYPING_TIMES[index]!;
    const typingEnd = typingStart + TIMELINE.MOK_TYPING_DURATION;
    if (frame >= typingStart && frame < typingEnd) {
      currentlyTyping.push(user.id);
    }
  });
  
  if (showShemTypingInDcc) {
    currentlyTyping.push('me');
  }
  
  if (currentlyTyping.length > 0) {
    typingUsers.push({ chatId: 'g1', userIds: currentlyTyping });
  }
  
  const forwardModalState = frame >= TIMELINE.FORWARD_MODAL_OPEN_START && frame < TIMELINE.CYTEC_VIEW_START
    ? {
        isOpen: true,
        message: {
          id: 1,
          senderId: 'u1',
          text: dccMessageText,
          time: '9:00 AM',
          reactions: [],
        } as Message,
      }
    : { isOpen: false, message: null };
  
  const cytecSelectedInModal = frame >= TIMELINE.FORWARD_MODAL_SELECT_START && frame < TIMELINE.CYTEC_VIEW_START;
  const forwardModalSelectedIds = cytecSelectedInModal ? new Set(['g2']) : undefined;
  
  return {
    selectedChat: dccGroup,
    messages: { ...initialMessages, g1: dccMessages },
    forwardModal: forwardModalState,
    currentUser,
    typingUsers,
    hoveredMessageId: showHoverOnClarence ? 1 : null,
  };
};

const getCytecState = (frame: number): InitialState => {
  const wipeComplete = frame >= TIMELINE.WIPE_END;
  
  const cytecMessages: Message[] = [];
  
  if (wipeComplete) {
    cytecMessages.push({
      id: 100,
      senderId: 'me',
      text: `--- Forwarded ---\n${dccMessageText}`,
      time: '9:05 AM',
      forwarded: true,
      reactions: [],
    });
  }
  
  const shemReplySent = frame >= TIMELINE.SHEM_REPLY_MESSAGE_START;
  const shemReply2Sent = frame >= TIMELINE.SHEM_REPLY_MESSAGE_2_START;
  
  if (shemReplySent) {
    cytecMessages.push({
      id: 101,
      senderId: 'me',
      text: "As per DCC's instructions",
      time: '9:06 AM',
      reactions: [],
    });
  }
  
  if (shemReply2Sent) {
    cytecMessages.push({
      id: 102,
      senderId: 'me',
      text: 'We will be officially renaming and focus more on experimentation now',
      time: '9:07 AM',
      reactions: [],
    });
  }
  
  const sngReplySent = frame >= TIMELINE.SNG_REPLY_START;
  const eugeneReplySent = frame >= TIMELINE.EUGENE_REPLY_START;
  const calvinReplySent = frame >= TIMELINE.CALVIN_REPLY_START;
  
  if (sngReplySent) {
    cytecMessages.push({
      id: 103,
      senderId: 'u8',
      text: 'About damn time',
      time: '9:08 AM',
      reactions: [],
    });
  }
  
  if (eugeneReplySent) {
    cytecMessages.push({
      id: 104,
      senderId: 'u2',
      text: '🎉',
      time: '9:09 AM',
      reactions: [],
    });
  }
  
  if (calvinReplySent) {
    cytecMessages.push({
      id: 105,
      senderId: 'u4',
      text: 'on it maam, updating github repo now 🫡',
      time: '9:10 AM',
      reactions: [],
    });
  }
  
  const typingUsers: TypingState[] = [];
  const showShemTypingInCytec = frame >= TIMELINE.SHEM_REPLY_TYPING_START && frame < TIMELINE.SHEM_REPLY_MESSAGE_2_START;
  if (showShemTypingInCytec) {
    typingUsers.push({ chatId: 'g2', userIds: ['me'] });
  }
  
  return {
    selectedChat: cytecGroup,
    messages: { ...initialMessages, g2: cytecMessages },
    forwardModal: { isOpen: false, message: null },
    currentUser,
    typingUsers,
    hoveredMessageId: null,
  };
};

interface PhaseViewProps {
  state: InitialState;
  showForwardModal: boolean;
  forwardModalState: { isOpen: boolean; message: Message | null };
  forwardModalSelectedIds: Set<string> | undefined;
  forwardButtonScale?: number;
}

const PhaseView = ({ state, showForwardModal, forwardModalState, forwardModalSelectedIds, forwardButtonScale }: PhaseViewProps) => (
  <Providers initialState={state} readOnly>
    <div style={{
      display: 'flex',
      height: '100%',
      width: '100%',
      minWidth: '2304px',
      transform: 'scale(0.833)',
      transformOrigin: 'top left',
    }}>
      <Navigation activeView="chat" onViewChange={() => {}} />
      <Sidebar />
      <MainContent />
      {showForwardModal && (
        <ForwardModal
          isOpen={forwardModalState.isOpen}
          onClose={() => {}}
          onForward={() => {}}
          targets={[...groups, ...users]}
          selectedTargetIds={forwardModalSelectedIds}
          forwardButtonScale={forwardButtonScale}
        />
      )}
    </div>
  </Providers>
);

export const VideoComposition = () => {
  const frame = useCurrentFrame();
  
  const isWiping = frame >= TIMELINE.CYTEC_VIEW_START && frame < TIMELINE.WIPE_END;
  const isCytecView = frame >= TIMELINE.WIPE_END;
  
  const wipeProgress = isWiping
    ? interpolate(frame, [TIMELINE.CYTEC_VIEW_START, TIMELINE.WIPE_END], [0, 100])
    : isCytecView ? 100 : 0;
  
  const dccState = getDccState(Math.min(frame, TIMELINE.CYTEC_VIEW_START - 1));
  const cytecState = getCytecState(frame);
  
  const dccForwardModalState = dccState.forwardModal ?? { isOpen: false, message: null };
  const dccForwardModalSelectedIds = frame >= TIMELINE.FORWARD_MODAL_SELECT_START && frame < TIMELINE.CYTEC_VIEW_START
    ? new Set(['g2'])
    : undefined;
  
  const isButtonAnimating = frame >= TIMELINE.FORWARD_BUTTON_CLICK_START && frame < TIMELINE.CYTEC_VIEW_START;
  const forwardButtonScale = isButtonAnimating
    ? (() => {
        const buttonFrame = frame - TIMELINE.FORWARD_BUTTON_CLICK_START;
        const maxFrames = BUTTON_CLICK_DURATION;
        const progress = Math.min(buttonFrame / maxFrames, 1);
        if (progress < 0.25) {
          return 1 - (0.3 * (progress / 0.25));
        } else if (progress < 0.5) {
          return 0.7 + (0.35 * ((progress - 0.25) / 0.25));
        } else {
          return 1.05 - (0.05 * ((progress - 0.5) / 0.5));
        }
      })()
    : 1;
  
  return (
    <AbsoluteFill style={{ backgroundColor: '#fff' }}>
      <PhaseView
        state={dccState}
        showForwardModal={frame < TIMELINE.CYTEC_VIEW_START}
        forwardModalState={dccForwardModalState}
        forwardModalSelectedIds={dccForwardModalSelectedIds}
        forwardButtonScale={forwardButtonScale}
      />
      {frame >= TIMELINE.CYTEC_VIEW_START && (
        <AbsoluteFill style={{
          clipPath: isWiping ? `inset(0 ${100 - wipeProgress}% 0 0)` : undefined,
        }}>
          <PhaseView
            state={cytecState}
            showForwardModal={false}
            forwardModalState={{ isOpen: false, message: null }}
            forwardModalSelectedIds={undefined}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
