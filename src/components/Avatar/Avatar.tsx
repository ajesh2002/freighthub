import * as React from 'react';
import { cx } from '../../utils/cx';
import { avatarColor, initials } from '../../utils/avatar';
import './Avatar.css';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Full name; drives both the initials and the (stable) colour. */
  name: string;
  size?: 'sm' | 'md' | 'lg';
  shape?: 'circle' | 'rounded';
  /** Override the hashed background colour. */
  color?: string;
  src?: string;
}

export function Avatar({ name, size = 'md', shape = 'circle', color, src, className, style, ...rest }: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cx('fh-avatar', `fh-avatar--${size}`, `fh-avatar--${shape}`, className)}
      style={{ background: color ?? avatarColor(name), ...style }}
      {...rest}
    >
      {src ? <img src={src} alt="" /> : initials(name)}
    </span>
  );
}
