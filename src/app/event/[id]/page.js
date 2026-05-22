'use client';
import { useState } from 'react';
import PackageCard from '@/components/PackageCard/PackageCard';
import PricingSummary from '@/components/PricingSummary/PricingSummary';
import CheckoutOptions from '@/components/CheckoutOptions/CheckoutOptions';
import { useBooking } from '@/context/BookingContext';
import styles from './page.module.css';

const mockPackages = [
  {
    id: 1,
    title: 'Package 1',
    tags: 'TICKETS, HOTEL & TRANSFER',
    price: 920,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800&auto=format&fit=crop',
    description: 'Choose from 2 outstanding hotels, great ticket options and organised transfer between your hotel and the stadium all included in one price.',
    addons: 'Add on - flights, insurance and other extras at our negotiated rates.'
  },
  {
    id: 2,
    title: 'Package 2',
    tags: 'TICKETS, HOTEL & TRANSFER',
    price: 1150,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
    description: 'Enjoy a premium hotel experience, VIP ticket options, and seamless transfers to the stadium, all in a single package.',
    addons: 'Add on - exclusive tours, gourmet dining experiences, and insurance at discounted rates.'
  },
  {
    id: 3,
    title: 'Package 3',
    tags: 'TICKETS, HOTEL & TRANSFER',
    price: 750,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop',
    description: 'A fantastic value package including budget-friendly accommodations, standard ticket access, and convenient nearby transfers to the venue.',
    addons: 'Add on - local experiences, insurance, and transportation options at special rates.'
  }
];

export default function EventPage() {
  const { bookingState, updateBooking } = useBooking();
  const [selectedPackageId, setSelectedPackageId] = useState(1);

  const handleSelectPackage = (pkg) => {
    setSelectedPackageId(pkg.id);
    updateBooking('packageBasePrice', pkg.price);
  };

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <img 
          src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2000&auto=format&fit=crop" 
          alt="France vs New Zealand Rugby Stadium" 
          className={styles.heroImage}
        />
        <div className={styles.overlay}></div>
        <div className={styles.heroContent}>
          <p className={styles.date}>SAT, 7 FEB 2026</p>
          <h1 className={styles.title}>France vs New Zealand</h1>
        </div>
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <div className={styles.locationSection}>
            <div className={styles.locationInfo}>
              <span className={styles.locationLabel}>LOCATION</span>
              <h2 className={styles.locationTitle}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--accent-color)' }}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Eden Park, New Zealand
              </h2>
              <p className={styles.locationDesc}>
                Pitch Experiences works across all major sports and the biggest entertainment events 
                with exclusive packages at some of the world's most iconic venues.
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=600&auto=format&fit=crop" 
              alt="Eden Park Stadium" 
              className={styles.locationImage}
            />
          </div>

          <div className={styles.packagesGrid}>
            {mockPackages.map(pkg => (
              <PackageCard 
                key={pkg.id} 
                packageData={pkg} 
                isSelected={selectedPackageId === pkg.id}
                onSelect={() => handleSelectPackage(pkg)}
              />
            ))}
          </div>

          <CheckoutOptions />
        </div>

        <div className={styles.sidebar}>
          <PricingSummary />
        </div>
      </div>
    </main>
  );
}
