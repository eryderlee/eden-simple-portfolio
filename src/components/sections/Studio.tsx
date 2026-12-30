'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Crimson_Pro } from 'next/font/google';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EMAIL, STUDIO_URL } from '@/lib/site';
import styles from './Studio.module.css';

gsap.registerPlugin(ScrollTrigger);

const crimson = Crimson_Pro({
  subsets: ['latin'],
  weight: '500',
  style: ['normal', 'italic'],
  display: 'swap',
  preload: false, // the section sits well below the first screen
});

const SERVICES = [
  'Websites built to bring in enquiries',
  'A client dashboard for bookings, ads and jobs',
  'Automation and local SEO',
];

export default function Studio() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const creamRef = useRef<HTMLDivElement>(null);
  const dragonRef = useRef<HTMLImageElement>(null);
  const shotRef = useRef<HTMLElement>(null);

  /* Everything is visible without this. It only adds the spread and drift, and
     visitors who ask for reduced motion keep the still version. */
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current;

      gsap.fromTo(glowRef.current, { opacity: 0.15 }, {
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 45%', scrub: true },
      });

      // Finishes before the dark heading text reaches the middle of the screen.
      gsap.fromTo(creamRef.current, { scaleY: 0.72, opacity: 0.4 }, {
        scaleY: 1,
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 95%', end: 'top 50%', scrub: true },
      });

      gsap.fromTo(dragonRef.current, { y: 70 }, {
        y: -50,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'top -60%', scrub: 0.6 },
      });

      gsap.fromTo(shotRef.current, { y: 70 }, {
        y: 0,
        ease: 'none',
        scrollTrigger: { trigger: shotRef.current, start: 'top bottom', end: 'top 45%', scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="studio" className={styles.section} aria-labelledby="studio-title">
      <div className={styles.bleed} aria-hidden="true">
        <div ref={glowRef} className={styles.glow} />
        <div ref={creamRef} className={styles.cream} />
      </div>

      <div className={styles.inner}>
        <Image
          ref={dragonRef}
          src="/images/ryder-dragon.webp"
          alt=""
          width={1000}
          height={1049}
          sizes="(max-width: 767px) 300px, 500px"
          className={styles.dragon}
        />

        <div className={styles.copy}>
          <p className={styles.eyebrow}>My studio</p>
          <h2 id="studio-title" className={`${crimson.className} ${styles.title}`}>
            <span>Ryder </span>
            <em>Digital</em>
          </h2>

          <div className={styles.row}>
            <div>
              <p className={`${crimson.className} ${styles.lede}`}>
                I run a studio that gets local service businesses found, then booked.
              </p>
              <div className={`${crimson.className} ${styles.actions}`}>
                <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                  Visit the studio
                </a>
                <a href={`mailto:${EMAIL}`} data-cursor="EMAIL" className={styles.secondary}>
                  Email me
                </a>
              </div>
            </div>
            <ul className={styles.services}>
              {SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <figure ref={shotRef} className={styles.shot}>
        <div className={styles.frame}>
          <Image
            src="/images/ryder-dashboard-overview.webp"
            alt="The Ryder Digital client dashboard for a demo decking business, showing revenue, jobs, enquiries, bookings and the week ahead"
            width={1440}
            height={896}
            sizes="(max-width: 767px) 800px, 1200px"
          />
        </div>
        <figcaption className={styles.caption}>The client dashboard, shown with demo data</figcaption>
      </figure>
    </section>
  );
}
