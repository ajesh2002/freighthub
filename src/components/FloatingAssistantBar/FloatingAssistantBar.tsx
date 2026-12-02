import * as React from 'react';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../hooks/useControllableState';
import { Icon } from '../Icon';
import './FloatingAssistantBar.css';

export interface FloatingAssistantBarProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  /** Called with the trimmed text on Enter or when the send button is pressed. */
  onSend?: (text: string) => void;
  onAdd?: () => void;
  onVoice?: () => void;
  placeholder?: string;
  /** Plays the Artifact's entrance animation + halo once. */
  intro?: boolean;
  /** `fixed` pins it bottom-centre (default); `inline` keeps it in the flow (Storybook, embedding). */
  position?: 'fixed' | 'inline';
  className?: string;
}

/** The blue send button is hidden until the user types, as in the Artifact. */
export function FloatingAssistantBar({
  value, defaultValue = '', onValueChange, onSend, onAdd, onVoice, placeholder = 'Work with Frida', intro, position = 'fixed', className,
}: FloatingAssistantBarProps) {
  const [text, setText] = useControllableState(value, defaultValue, onValueChange);
  const has = text.trim().length > 0;
  const send = () => { if (has) { onSend?.(text.trim()); setText(''); } };
  return (
    <div className={cx('fh-assistant', position === 'fixed' && 'fh-assistant--fixed', className)} data-intro={intro ? '' : undefined} role="search">
      <button type="button" className="fh-assistant__icon" aria-label="Add" onClick={onAdd}><Icon name="plus" /></button>
      <input
        className="fh-assistant__input"
        value={text}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } }}
      />
      <button type="button" className="fh-assistant__icon" aria-label="Voice input" onClick={onVoice}><Icon name="audio-lines" /></button>
      {has && <button type="button" className="fh-assistant__send" aria-label="Send" onClick={send}><Icon name="arrow-up" /></button>}
    </div>
  );
}
