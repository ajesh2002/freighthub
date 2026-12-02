import * as React from 'react';
import './SplitLayout.css';

export interface SplitLayoutProps {
  main: React.ReactNode;
  side: React.ReactNode;
  /** Right rail width in px (default 340). */
  sideWidth?: number;
}

export function SplitLayout({ main, side, sideWidth = 340 }: SplitLayoutProps) {
  return (
    <div className="fh-split" style={{ '--fh-split-side': `${sideWidth}px` } as React.CSSProperties}>
      <div className="fh-split__grid">
        <div className="fh-split__main">{main}</div>
        <aside className="fh-split__side">{side}</aside>
      </div>
    </div>
  );
}
