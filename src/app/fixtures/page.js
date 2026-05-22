'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import styles from './page.module.css';

const matches = [
  { id: 1, sport: 'Rugby', title: 'France vs New Zealand', date: 'SAT, 7 FEB 2026', price: '920', image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=800&auto=format&fit=crop' },
  { id: 2, sport: 'Rugby', title: 'France vs Italy', date: 'SAT, 7 FEB 2026', price: '920', image: 'https://images.unsplash.com/photo-1574914629385-46448b767aec?q=80&w=800&auto=format&fit=crop' },
  { id: 3, sport: 'Rugby', title: 'France vs Argentina', date: 'SAT, 7 FEB 2026', price: '920', image: 'https://images.unsplash.com/photo-1587848529241-e945c85b1c5c?q=80&w=800&auto=format&fit=crop' },
  { id: 4, sport: 'Rugby', title: 'France vs Japan', date: 'SAT, 7 FEB 2026', price: '920', image: 'https://images.unsplash.com/photo-1589882263435-0248882a61b6?q=80&w=800&auto=format&fit=crop' },
  { id: 5, sport: 'Tennis', title: 'The Boodles Tennis', date: 'WED, 12 JUL 2026', price: '450', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=800&auto=format&fit=crop' },
  { id: 6, sport: 'Football', title: 'Champions League Final', date: 'SAT, 30 MAY 2026', price: '1200', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop' },
  { id: 7, sport: 'Darts', title: 'World Darts Championship', date: 'THU, 15 DEC 2026', price: '150', image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=800&auto=format&fit=crop' }
];

function FixturesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedSport = searchParams.get('sport') || 'Rugby';
  
  const filteredMatches = matches.filter(m => m.sport.toLowerCase() === selectedSport.toLowerCase());

  const tabs = ['France', 'England', 'Argentina', 'Australia', 'Fiji', 'Ireland', 'Italy', 'Japan', 'New Zealand', 'Scotland', 'South Africa'];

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
          <p className={styles.date}>2026</p>
          <h1 className={styles.title}>{selectedSport} Events</h1>
        </div>
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.agendaSection}>
          <div className={styles.agendaInfo}>
            <h2 className={styles.agendaTitle}>Agenda</h2>
            <p className={styles.agendaDesc}>
              Pitch Experiences works across all major sports and the biggest entertainment events 
              with exclusive packages at some of the world's most iconic venues. 2024 is a huge year 
              for sport, and this is your chance to join us Pitchside.
            </p>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1548625361-ec853110ebf6?q=80&w=600&auto=format&fit=crop" 
            alt="Venue" 
            className={styles.agendaImage}
          />
        </div>

        {selectedSport.toLowerCase() === 'rugby' && (
          <div className={styles.tabsContainer}>
            {tabs.map((tab, idx) => (
              <button key={tab} className={`${styles.tabBtn} ${idx === 0 ? styles.activeTab : ''}`}>
                {tab}
              </button>
            ))}
          </div>
        )}

        <div className={styles.grid}>
          {filteredMatches.length > 0 ? filteredMatches.map(match => (
            <div key={match.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={match.image} alt={match.title} className={styles.cardImage} />
                <div className={styles.cardOverlay}>
                  <h3 className={styles.cardTitle}>{match.title}</h3>
                  <p className={styles.cardDate}>{match.date}</p>
                </div>
              </div>
              <div className={styles.cardContent}>
                <p className={styles.price}>From £{match.price} pps</p>
                <p className={styles.desc}>
                  Choose from Hotel + Ticket packages to full packages that include return flights.
                </p>
                <button className={styles.bookBtn} onClick={() => router.push('/event/1')}>BOOK NOW &rarr;</button>
              </div>
            </div>
          )) : (
            <p style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center', fontSize: '1.2rem', color: '#666' }}>
              No upcoming events found for {selectedSport}.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

export default function FixturesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FixturesContent />
    </Suspense>
  );
}
