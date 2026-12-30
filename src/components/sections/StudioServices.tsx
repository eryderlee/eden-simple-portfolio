import type { ReactNode, Ref } from 'react';
import styles from './StudioServices.module.css';

const INK = '#1a1a1a';
const RED = '#781919';
const LINE = '#e2d5ce';
const TINT = '#f3e7e3';

/* The drawings are decoration: the heading and line under each one carry the
   meaning, so they are hidden from screen readers. */

/* A web page with an enquiry landing on top of it. */
const WebsiteDrawing = (
  <svg viewBox="0 0 320 190" aria-hidden="true">
    <rect x="22" y="22" width="222" height="190" rx="12" fill="#fff" stroke={LINE} />
    <path d="M22 48h222" stroke={LINE} />
    <circle cx="38" cy="35" r="3.5" fill={LINE} />
    <circle cx="50" cy="35" r="3.5" fill={LINE} />
    <circle cx="62" cy="35" r="3.5" fill={LINE} />
    <rect x="42" y="68" width="122" height="11" rx="5.5" fill={INK} />
    <rect x="42" y="87" width="84" height="11" rx="5.5" fill={INK} />
    <rect x="42" y="111" width="104" height="5" rx="2.5" fill={LINE} />
    <rect x="42" y="122" width="88" height="5" rx="2.5" fill={LINE} />
    <rect x="42" y="142" width="74" height="24" rx="12" fill={RED} />
    <rect x="58" y="151" width="42" height="5" rx="2.5" fill="#fff" />
    <g className={styles.pop}>
      <rect x="150" y="104" width="152" height="60" rx="12" fill="#fff" stroke={RED} strokeOpacity="0.35" />
      <circle cx="174" cy="134" r="12" fill={RED} />
      <path d="m168.5 134 4 4 7-8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="195" y="130" fontSize="12.5" fontWeight="600" fill={INK}>New enquiry</text>
      <text x="195" y="146" fontSize="11" fill="#6b5f5a">Back deck, 6 x 4 m</text>
    </g>
  </svg>
);

/* A week of bars filling up beside a booked visit. */
const DashboardDrawing = (
  <svg viewBox="0 0 320 190" aria-hidden="true">
    <path d="M22 150h276M22 112h276M22 74h276" stroke="#fff" strokeOpacity="0.14" />
    {[34, 52, 44, 70, 62, 92, 114].map((height, i) => (
      <rect
        key={height}
        className={styles.bar}
        style={{ transitionDelay: `${i * 45}ms` }}
        x={30 + i * 38}
        y={150 - height}
        width="22"
        height={height}
        rx="5"
        fill="#faf9f5"
        fillOpacity={i === 6 ? 1 : 0.22 + i * 0.04}
      />
    ))}
    <g className={styles.pop}>
      <rect x="22" y="26" width="158" height="54" rx="12" fill="#faf9f5" />
      <rect x="32" y="36" width="34" height="34" rx="8" fill={RED} />
      <text x="49" y="49" fontSize="8.5" fontWeight="600" textAnchor="middle" fill="#fff">TUE</text>
      <text x="49" y="63" fontSize="13" fontWeight="600" textAnchor="middle" fill="#fff">14</text>
      <text x="77" y="50" fontSize="12.5" fontWeight="600" fill={INK}>Visit booked</text>
      <text x="77" y="66" fontSize="11" fill="#6b5f5a">9:00 am, Berwick</text>
    </g>
  </svg>
);

/* A street map with the business first, and a missed call answered by text. */
const SearchDrawing = (
  <svg viewBox="0 0 320 190" aria-hidden="true">
    <path d="M-10 62 118 40l92 34 130-26M-10 140l110-20 96 28 144-34M72-10l24 210M206-10l-14 210M282-10l10 210" fill="none" stroke={LINE} strokeWidth="9" />
    <circle cx="96" cy="86" r="42" fill={TINT} />
    <path d="M96 116c-16-19-24-30-24-41a24 24 0 0 1 48 0c0 11-8 22-24 41Z" fill={RED} />
    <text x="96" y="81" fontSize="17" fontWeight="600" textAnchor="middle" fill="#fff">1</text>
    <circle cx="238" cy="36" r="11" fill="#fff" stroke={LINE} strokeWidth="2" />
    <text x="238" y="40" fontSize="11" textAnchor="middle" fill="#6b5f5a">2</text>
    <circle cx="38" cy="154" r="11" fill="#fff" stroke={LINE} strokeWidth="2" />
    <text x="38" y="158" fontSize="11" textAnchor="middle" fill="#6b5f5a">3</text>
    <g className={styles.pop}>
      <path d="M156 100h134a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12H156a12 12 0 0 1-12-12v-32a12 12 0 0 1 12-12Z" fill={INK} />
      <text x="158" y="123" fontSize="11.5" fill="#faf9f5">Sorry we missed you.</text>
      <text x="158" y="141" fontSize="11.5" fill="#faf9f5">What needs doing?</text>
    </g>
  </svg>
);

const SERVICES: { title: string; line: string; drawing: ReactNode; dark?: boolean }[] = [
  { title: 'Websites', line: 'Built to turn a visit into an enquiry.', drawing: WebsiteDrawing },
  { title: 'Client dashboard', line: 'Bookings, ads, jobs and messages in one place.', drawing: DashboardDrawing, dark: true },
  { title: 'Automation and local SEO', line: 'Found first on the map, with every missed call followed up.', drawing: SearchDrawing },
];

export default function StudioServices({ headingClass, listRef }: { headingClass: string; listRef: Ref<HTMLUListElement> }) {
  return (
    <ul ref={listRef} className={styles.list}>
      {SERVICES.map(({ title, line, drawing, dark }) => (
        <li key={title} className={dark ? `${styles.card} ${styles.dark}` : styles.card}>
          {drawing}
          <div className={styles.text}>
            <h3 className={`${headingClass} ${styles.heading}`}>{title}</h3>
            <p>{line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
