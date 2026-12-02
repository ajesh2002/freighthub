import * as React from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../../utils/cx';
import { useEscape } from '../../hooks/useEscape';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { usePortalContainer } from '../../hooks/usePortalContainer';
import { IconButton } from '../IconButton';
import './Modal.css';

export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Max width in px. The Artifact uses 460 – 560. */
  maxWidth?: number;
  /** The Artifact's dialogs close only through their buttons, so this defaults to false. */
  closeOnOverlayClick?: boolean;
  /** Accessibility addition: Esc closes. Set false to match the original exactly. */
  closeOnEscape?: boolean;
  /** Renders a close (x) button in the header. */
  showClose?: boolean;
  footer?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export function Modal({
  open, onClose, title, description, maxWidth = 520, closeOnOverlayClick = false, closeOnEscape = true, showClose = false, footer, className, children,
}: ModalProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const container = usePortalContainer();
  useFocusTrap(ref, open, container);
  const titleId = React.useId();
  const descId = React.useId();
  useEscape(open && closeOnEscape && !!onClose, () => onClose?.());
  if (!open || typeof document === 'undefined') return null;
  return createPortal(
    <div className="fh-modal-overlay" onMouseDown={(e) => { if (closeOnOverlayClick && e.target === e.currentTarget) onClose?.(); }}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cx('fh-modal', className)}
        style={{ maxWidth }}
      >
        <div className="fh-modal__head">
          <div className="fh-modal__titles">
            <h2 id={titleId} className="fh-modal__title">{title}</h2>
            {description && <p id={descId} className="fh-modal__desc">{description}</p>}
          </div>
          {showClose && onClose && <IconButton icon="x" aria-label="Close dialog" variant="plain" size="sm" onClick={onClose} />}
        </div>
        {children}
        {footer && <div className="fh-modal__footer">{footer}</div>}
      </div>
    </div>,
    container ?? document.body,
  );
}
