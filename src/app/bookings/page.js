'use client';
import styles from './page.module.css';

const bookings = [
  {
    id: '321CBA',
    title: 'Rugby Legends and Butchery Experience',
    date: '24 August 2026',
  },
  {
    id: '321CBB',
    title: 'Springboks vs England',
    date: '24 August 2026',
  }
];

export default function BookingsPage() {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <img 
          src="https://images.unsplash.com/photo-1548625361-ec853110ebf6?q=80&w=2000&auto=format&fit=crop" 
          alt="Stadium" 
          className={styles.heroImage}
        />
        <div className={styles.overlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>My bookings</h1>
        </div>
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.bookingsList}>
          {bookings.map(booking => (
            <div key={booking.id} className={styles.bookingCard}>
              <div className={styles.bookingInfo}>
                <h2 className={styles.bookingTitle}>{booking.title}</h2>
                <div className={styles.meta}>
                  <p>{booking.date}</p>
                  <p>Booking reference: {booking.id}</p>
                </div>
              </div>
              <button className={styles.bookBtn}>Book now &rarr;</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
