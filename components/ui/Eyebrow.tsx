import { ElementType, HTMLAttributes } from 'react';

interface EyebrowProps extends HTMLAttributes<HTMLElement> {
  tone?: 'default' | 'muted' | 'accent';
  as?: ElementType;
  withDot?: boolean;
}

const toneMap = {
  default: 'text-fg-mid',
  muted: 'text-fg-muted',
  accent: 'text-fg-strong',
};

export function Eyebrow({
  tone = 'default',
  as: Tag = 'p',
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  withDot: _withDot, // kept for older call sites; labels no longer carry a dot
  className = '',
  children,
  ...rest
}: EyebrowProps) {
  return (
    <Tag
      className={`text-eyebrow inline-flex items-center gap-2 ${toneMap[tone]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
