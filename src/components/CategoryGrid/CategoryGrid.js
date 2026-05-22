import Link from 'next/link';
import styles from './CategoryGrid.module.css';

const categories = [
  { id: 'rowing', title: 'Rowing', image: 'https://images.unsplash.com/photo-1519861531473-920026073cb6?q=80&w=600&auto=format&fit=crop' },
  { id: 'rugby', title: 'Rugby', image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=600&auto=format&fit=crop' },
  { id: 'darts', title: 'Darts', image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=600&auto=format&fit=crop' },
  { id: 'football', title: 'Football', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop' },
  { id: 'cricket', title: 'Cricket', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=600&auto=format&fit=crop' },
  { id: 'horse-racing', title: 'Horse Racing', image: 'https://images.unsplash.com/photo-1432887382229-37367ccebf78?q=80&w=600&auto=format&fit=crop' },
  { id: 'music', title: 'Music', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=600&auto=format&fit=crop' },
  { id: 'tennis', title: 'Tennis', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=600&auto=format&fit=crop' }
];

export default function CategoryGrid() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h4 className={styles.subtitle}>WELCOME TO PITCH EXPERIENCES</h4>
          <h2 className={styles.title}>The Home of World Class Experiences</h2>
          <p className={styles.description}>
            Pitch Experiences is a hospitality and events company operating within premium sports and entertainment. 
            The Gold Cup to Cup Finals, the greatest gigs and most exclusive events, watch from the best seats in the house.
          </p>
        </div>
        
        <div className={styles.grid}>
          {categories.map(category => (
          <Link href={`/fixtures?sport=${category.title}`} key={category.id} style={{ textDecoration: 'none' }}>
            <div className={styles.card}>
              <img src={category.image} alt={category.title} className={styles.cardImage} />
              <div className={styles.cardOverlay}>
                <h3 className={styles.cardTitle}>{category.title}</h3>
              </div>
            </div>
          </Link>
        ))}
        </div>
      </div>
    </section>
  );
}
