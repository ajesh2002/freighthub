import * as React from 'react';
import './AppShell.css';

export interface AppShellProps {
  header?: React.ReactNode;
  /** Usually <NavRail />. */
  nav?: React.ReactNode;
  /** Usually <FloatingAssistantBar />. */
  assistant?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({ header, nav, assistant, children }: AppShellProps) {
  return (
    <div className="fh-shell">
      {header && <div className="fh-shell__header">{header}</div>}
      <div className="fh-shell__body">
        {nav}
        <main className="fh-shell__main">{children}</main>
      </div>
      {assistant}
    </div>
  );
}
