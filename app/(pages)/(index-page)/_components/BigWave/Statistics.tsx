'use client';

import Link from 'next/link';
import styles from './Statistics.module.scss';

const cards = [
  {
    title: 'Blurb',
    description:
      'Blurb',
    button: { label: 'See our playbook', href: '/playbook' },
  },
  {
    title: 'Blurb',
    description:
      'Blurb',
    button: { label: 'Explore our process', href: '/process' },
  },
  {
    title: 'Blurb',
    description:
      'Blurb',
    button: { label: 'Learn more', href: '/approach' },
  },
];

export default function Statistics() {
  return (
    <div className={styles.cards}>
      {cards.map((card) => (
        <div className={styles.card} key={card.title}>
          <h3 className={styles.cardTitle}>{card.title}</h3>
          <p className={styles.cardDescription}>{card.description}</p>
          <Link href={card.button.href} className={styles.cardButton}>
            {card.button.label}
          </Link>
        </div>
      ))}
    </div>
  );
}
