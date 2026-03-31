import { convertEmoji } from './emoji';

export const renderMarkdown = (text: string): (string | { type: 'bold'; content: string })[] => {
  const converted = convertEmoji(text);
  const parts = converted.split(/(\*\*[^*]+\*\*)/g);
  
  return parts.map((part) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return { type: 'bold' as const, content: part.slice(2, -2) };
    }
    return part;
  });
};
