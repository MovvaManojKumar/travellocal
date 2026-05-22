'use client';
import { useRouter } from 'next/navigation';
import { useBooking } from '@/context/BookingContext';
import styles from './PricingSummary.module.css';

export default function PricingSummary() {
  const router = useRouter();
  const { bookingState, calculateTotal } = useBooking();

  return (
    <div className={styles.summaryCard}>
      <div className={styles.notice}>
        Pricing might change at checkout subject to demand
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>Pricing Summary</h3>
        
        <div className={styles.totalSection}>
          <span className={styles.badge}>Total Price</span>
          <div className={styles.price}>£{calculateTotal().toFixed(2)}</div>
          <div className={styles.subPrice}>
            {bookingState.adults} x £{bookingState.packageBasePrice}
          </div>
        </div>

        <div className={styles.customizations}>
          <h4 className={styles.customizationsTitle}>Customizations</h4>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <span>Slidelines</span>
              <span className={styles.discount}>-£{Math.abs(bookingState.slidelinesDiscount).toFixed(2)}</span>
            </li>
            <li className={styles.listItem}>
              <span>Hotel Upgraded</span>
              <span className={styles.extra}>+£{bookingState.hotelUpgradePrice.toFixed(2)}</span>
            </li>
            <li className={styles.listItem}>
              <span>Room Upgraded</span>
              <span className={styles.extra}>+£{bookingState.roomUpgradePrice.toFixed(2)}</span>
            </li>
          </ul>
        </div>

        <button 
          className="btn-primary" 
          style={{width: '100%', marginTop: '1.5rem'}}
          onClick={() => router.push('/checkout')}
        >
          Proceed to Next Step
        </button>

        <p className={styles.disclaimer}>
          Kindly be aware that billing will be processed in the default currency rather than your selected currency.
        </p>
      </div>
    </div>
  );
}
