import type { ReactNode, Ref } from 'react';
import styles from './StudioServices.module.css';

type Service = {
  title: string;
  line: string;
  /* A small notification showing the service at work. */
  tone: 'light' | 'red' | 'ink';
  tile: ReactNode;
  event: string;
  detail: string;
  end?: ReactNode;
};

const SERVICES: Service[] = [
  {
    title: 'Websites',
    line: 'Built to turn a visit into an enquiry.',
    tone: 'light',
    tile: (
      <svg viewBox="0 0 38 38">
        <path d="m13 19.5 4 4 8.5-9" fill="none" stroke="#fff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    event: 'New enquiry',
    detail: 'Back deck, 6 × 4 m',
    end: <span className={styles.time}>now</span>,
  },
  {
    title: 'Client dashboard',
    line: 'Bookings, ads, jobs and messages in one place.',
    tone: 'red',
    tile: (
      <span className={styles.date}>
        <small>TUE</small>14
      </span>
    ),
    event: 'Visit booked',
    detail: '9:00 am, Berwick',
    end: (
      <svg viewBox="0 0 64 30" className={styles.spark}>
        <path d="M2 25c7 0 8-6 14-6s7 4 13 3 8-11 15-11 8-6 15-6" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="60" cy="5" r="2.75" fill="#fff" />
      </svg>
    ),
  },
  {
    title: 'Automation and local SEO',
    line: 'Show up on the map, and follow up every missed call.',
    tone: 'ink',
    tile: (
      <svg viewBox="0 0 38 38">
        <path d="M-2 13 40 7M-2 31l42-7M10-2l5 42M30-2l-3 42" stroke="#dccfc7" strokeWidth="2.5" />
        <path d="M19 29c-5.5-6-8-9.5-8-13a8 8 0 0 1 16 0c0 3.5-2.5 7-8 13Z" fill="#781919" />
        <circle cx="19" cy="16" r="2.75" fill="#fff" />
      </svg>
    ),
    event: 'Missed call, answered',
    detail: 'Sorry we missed you.',
  },
];

export default function StudioServices({ headingClass, listRef }: { headingClass: string; listRef: Ref<HTMLUListElement> }) {
  return (
    <ul ref={listRef} className={styles.list}>
      {SERVICES.map(({ title, line, tone, tile, event, detail, end }) => (
        <li key={title} className={styles.item}>
          {/* Decoration: the heading and line carry the meaning. */}
          <div className={`${styles.note} ${styles[tone]}`} aria-hidden="true">
            <span className={styles.tile}>{tile}</span>
            <span className={styles.words}>
              <b>{event}</b>
              <span>{detail}</span>
            </span>
            {end}
          </div>
          <div>
            <h3 className={`${headingClass} ${styles.heading}`}>{title}</h3>
            <p className={styles.line}>{line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
