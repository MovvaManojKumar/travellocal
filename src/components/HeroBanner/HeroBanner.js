'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './HeroBanner.module.css';

const featuredEvents = [
  {
    id: 1,
    title: 'France vs New Zealand',
    date: 'SAT, 7 FEB 2026',
    image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'Champions League Final',
    date: 'SAT, 30 MAY 2026',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'The Boodles Tennis',
    date: 'WED, 12 JUL 2026',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=2000&auto=format&fit=crop'
  }
];

export default function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredEvents.length);
    }, 5000); // Auto-scroll every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? featuredEvents.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredEvents.length);
  };

  const activeEvent = featuredEvents[currentIndex];

  return (
    <section className={styles.heroSection}>
      <div className={styles.imageWrapper}>
        {featuredEvents.map((event, index) => (
          <img 
            key={event.id}
            src={event.image} 
            alt={event.title} 
            className={`${styles.image} ${index === currentIndex ? styles.activeImage : styles.inactiveImage}`}
          />
        ))}
        <div className={styles.overlay}></div>
      </div>
      
      <button className={`${styles.arrowBtn} ${styles.leftArrow}`} onClick={handlePrev}>
        &#10094;
      </button>
      
      <button className={`${styles.arrowBtn} ${styles.rightArrow}`} onClick={handleNext}>
        &#10095;
      </button>

      <div className={styles.heroContent}>
        <div className={styles.dateLabel}>{activeEvent.date}</div>
        <h1 className={styles.title}>{activeEvent.title}</h1>
        <button className={styles.bookBtn} onClick={() => router.push(`/event/${activeEvent.id}`)}>
          Book now &rarr;
        </button>
      </div>
      
      <div className={styles.dotsContainer}>
        {featuredEvents.map((_, index) => (
          <button 
            key={index} 
            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
