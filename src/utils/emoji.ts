export const EMOJI_MAP: Record<string, string> = {
  ':thumbs_up:': '👍',
  ':thumbsup:': '👍',
  ':tada:': '🎉',
  ':celebrate:': '🎉',
  ':heart:': '❤️',
};

export const convertEmoji = (text: string): string => {
  return text.replace(/:\w+:/g, (match) => EMOJI_MAP[match] ?? match);
};
