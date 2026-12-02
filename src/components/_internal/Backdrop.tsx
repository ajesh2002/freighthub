import * as React from 'react';

/** Transparent full-screen layer: clicking anywhere outside a popover closes it. */
export function Backdrop({ onClose }: { onClose: () => void }) {
  return <button type="button" className="fh-backdrop" aria-hidden="true" tabIndex={-1} onClick={onClose} />;
}
