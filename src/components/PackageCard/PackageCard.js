import styles from './PackageCard.module.css';

export default function PackageCard({ packageData, onSelect, isSelected }) {
  return (
    <div className={`${styles.card} ${isSelected ? styles.selected : ''}`} onClick={onSelect}>
      <div className={styles.imageWrapper}>
        <img src={packageData.image} alt={packageData.title} className={styles.image} />
        <div className={styles.overlay}>
          <div className={styles.tags}>{packageData.tags}</div>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{packageData.title}</h3>
            <div className={styles.priceContainer}>
              <span className={styles.priceLabel}>FROM</span>
              <span className={styles.price}>£{packageData.price}<small>/person</small></span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.content}>
        <h4 className={styles.sectionTitle}>WHAT IS IT?</h4>
        <p className={styles.description}>{packageData.description}</p>
        <p className={styles.addons}>{packageData.addons}</p>
        <button className={styles.actionBtn}>
          {isSelected ? 'SELECTED ✓' : 'BOOK NOW →'}
        </button>
      </div>
    </div>
  );
}
