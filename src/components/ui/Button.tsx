import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  style,
  ...props
}: ButtonProps) => {
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 500,
    cursor: 'pointer',
    border: 'none',
    transition: 'background-color 0.15s',
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: '#6264A7',
      color: '#fff',
    },
    secondary: {
      backgroundColor: '#fff',
      border: '1px solid #e0e0e0',
      color: '#424242',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: '#424242',
    },
  };

  const sizes: Record<string, React.CSSProperties> = {
    sm: { padding: '4px 8px', fontSize: 12 },
    md: { padding: '8px 16px', fontSize: 14 },
    lg: { padding: '12px 24px', fontSize: 16 },
  };

  return (
    <button
      style={{ ...baseStyles, ...variants[variant], ...sizes[size], ...style }}
      {...props}
    >
      {children}
    </button>
  );
};
