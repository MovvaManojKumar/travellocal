import styles from './SelectionOption.module.css';

export default function SelectionOption({ title, subtitle, price, description, isSelected, onSelect }) {
  return (
    <div className={`${styles.optionCard} ${isSelected ? styles.selected : ''}`} onClick={onSelect}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.icon}>🛏️</span>
          <h3 className={styles.title}>{title}</h3>
        </div>
        <div className={styles.radioContainer}>
          {isSelected ? (
            <div className={styles.checkedCircle}>✓</div>
          ) : (
            <div className={styles.emptyCircle}></div>
          )}
        </div>
      </div>
      
      {(subtitle || price !== undefined) && (
        <div className={styles.meta}>
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
          {price > 0 && <span className={styles.price}>+ £{price}</span>}
        </div>
      )}
      
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
