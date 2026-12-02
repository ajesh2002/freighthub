import * as React from 'react';
import './ActivityTimeline.css';

export interface TimelineEntry { title: React.ReactNode; detail?: React.ReactNode; time?: React.ReactNode }

export function ActivityTimeline({ entries, 'aria-label': ariaLabel = 'Activity' }: { entries: TimelineEntry[]; 'aria-label'?: string }) {
  return (
    <ol className="fh-timeline" aria-label={ariaLabel}>
      {entries.map((e, i) => (
        <li className="fh-timeline__item" key={i}>
          <span className="fh-timeline__dot" aria-hidden="true" />
          <span className="fh-timeline__body">
            <span className="fh-timeline__title">{e.title}</span>
            {e.detail && <span className="fh-timeline__detail">{e.detail}</span>}
          </span>
          {e.time && <time className="fh-timeline__time">{e.time}</time>}
        </li>
      ))}
    </ol>
  );
}
