'use client';
import { useState } from 'react';
import { useBooking } from '@/context/BookingContext';
import ChangeHotelModal from '../Modals/ChangeHotelModal';
import ModifyTransferModal from '../Modals/ModifyTransferModal';
import styles from './CheckoutOptions.module.css';

export default function CheckoutOptions() {
  const { bookingState } = useBooking();
  const [isHotelModalOpen, setHotelModalOpen] = useState(false);
  const [isTransferModalOpen, setTransferModalOpen] = useState(false);

  return (
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>Package Summary Options</h3>

      <div className={styles.optionBox}>
        <div className={styles.optionHeader}>
          <span className={styles.icon}>🛏️</span>
          <h4 className={styles.optionTitle}>Hotel</h4>
          <button className={styles.modifyBtn} onClick={() => setHotelModalOpen(true)}>
            Modify &rarr;
          </button>
        </div>
        <div className={styles.optionDetails}>
          <p className={styles.primaryText}>{bookingState.hotel.name}</p>
          {bookingState.hotelUpgradePrice > 0 && (
            <p className={styles.priceText}>+ £{bookingState.hotelUpgradePrice}</p>
          )}
        </div>
      </div>

      <div className={styles.optionBox}>
        <div className={styles.optionHeader}>
          <span className={styles.icon}>🚗</span>
          <h4 className={styles.optionTitle}>Transfer Details</h4>
          <button className={styles.modifyBtn} onClick={() => setTransferModalOpen(true)}>
            Modify &rarr;
          </button>
        </div>
        <div className={styles.optionDetails}>
          <p className={styles.primaryText}>{bookingState.transfer.name}</p>
          {bookingState.transfer.price > 0 && (
            <p className={styles.priceText}>+ £{bookingState.transfer.price}</p>
          )}
        </div>
      </div>

      <ChangeHotelModal 
        isOpen={isHotelModalOpen} 
        onClose={() => setHotelModalOpen(false)} 
      />
      <ModifyTransferModal 
        isOpen={isTransferModalOpen} 
        onClose={() => setTransferModalOpen(false)} 
      />
    </div>
  );
}
