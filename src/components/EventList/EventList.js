import Link from 'next/link';
import styles from './EventList.module.css';

const events = [
  { id: 1, title: 'Six Nations and Autumn Internationals', image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=800&auto=format&fit=crop' },
  { id: 2, title: 'T20 and The Hundred', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop' },
  { id: 3, title: 'Paddy Power World Darts Championship', image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=800&auto=format&fit=crop' },
  { id: 4, title: 'The Boodles Tennis', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=800&auto=format&fit=crop' }
];

export default function EventList() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Upcoming Events</h2>
          <p className={styles.description}>
            Pitch Experiences works across all major sports and the biggest entertainment events 
            with exclusive packages at some of the world's most iconic venues. 
            2024 is a huge year for sport, and this is your chance to join us Pitchside.
          </p>
        </div>

        <div className={styles.grid}>
          {events.map(event => (
            <Link href={`/event/${event.id}`} key={event.id} style={{ textDecoration: 'none' }}>
              <div className={styles.card}>
                <img src={event.image} alt={event.title} className={styles.image} />
                <div className={styles.overlay}>
                  <h3 className={styles.cardTitle}>{event.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
