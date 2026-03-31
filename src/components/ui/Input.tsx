import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  style?: React.CSSProperties;
}

export const Input = ({ style, ...props }: InputProps) => (
  <input
    style={{
      border: 'none',
      outline: 'none',
      flex: 1,
      fontSize: 14,
      backgroundColor: 'transparent',
      ...style,
    }}
    {...props}
  />
);

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  style?: React.CSSProperties;
}

export const TextArea = ({ style, ...props }: TextAreaProps) => (
  <textarea
    style={{
      border: 'none',
      outline: 'none',
      flex: 1,
      fontSize: 14,
      resize: 'none',
      backgroundColor: 'transparent',
      ...style,
    }}
    {...props}
  />
);
