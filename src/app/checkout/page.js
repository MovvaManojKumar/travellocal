'use client';
import { useState, useEffect } from 'react';
import { useBooking } from '@/context/BookingContext';
import PricingSummary from '@/components/PricingSummary/PricingSummary';
import styles from './page.module.css';

export default function CheckoutPage() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,idd,cca2')
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a, b) => a.name.common.localeCompare(b.name.common));
        setCountries(sorted);
      })
      .catch(console.error);
  }, []);
  return (
    <main className={styles.main}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <h1 className={styles.pageTitle}>Guest details</h1>
          <p className={styles.subtitle}>Please enter contact details</p>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>TICKET DETAILS WILL BE SENT TO</h3>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>PHONE NUMBER</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <select className={styles.input} style={{ width: '110px' }} defaultValue="+27">
                    <option value="+27">ZA +27</option>
                    {countries.map(c => {
                      const code = c.idd?.root ? `${c.idd.root}${c.idd.suffixes?.[0] || ''}` : '';
                      return code && code !== '+27' ? <option key={c.cca2} value={code}>{c.cca2} {code}</option> : null;
                    })}
                  </select>
                  <input type="text" placeholder="Phone number" className={styles.input} style={{ flex: 1 }} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>NATIONALITY</label>
                <select className={styles.input}>
                  <option value="">Select country</option>
                  {countries.map(c => (
                    <option key={c.cca2} value={c.name.common}>{c.name.common}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>EMAIL</label>
                <input type="email" placeholder="Email address" className={styles.input} />
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeaderFlex}>
              <h3 className={styles.sectionTitle}>Existing Travellers</h3>
              <span className={styles.counter}>Adults (&gt; 12yrs) <span className={styles.added}>0/2 Added</span></span>
            </div>

            <div className={styles.travellerCard}>
              <div className={styles.travellerHeader}>
                <input type="checkbox" className={styles.checkbox} />
                <span className={styles.name}>Mr John Doe (Male)</span>
                <span className={styles.chevron}>▼</span>
              </div>
              <div className={styles.travellerDetails}>
                <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> 
                  +27 894 328 4828
                </p>
                <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> 
                  johndoe827387@gmail.com
                </p>
                
                <div className={styles.passportBox}>
                  <div className={styles.passportHeader}>
                    <h4>Passport information</h4>
                    <span>▲</span>
                  </div>
                  <div className={styles.passportGrid}>
                    <span>Nationality</span> <span>European</span>
                    <span>Date of Birth</span> <span>06/08/1999</span>
                    <span>Passport Number</span> <span>2389482390582390</span>
                    <span>Date Issued</span> <span>06/08/2008</span>
                    <span>Expiry Date</span> <span>06/08/2036</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.travellerCardCollapsed}>
              <input type="checkbox" className={styles.checkbox} />
              <span className={styles.name}>Miss. Jane Doe (Female)</span>
            </div>
            <div className={styles.travellerCardCollapsed}>
              <input type="checkbox" className={styles.checkbox} />
              <span className={styles.name}>Mr Calvain Doe (Male)</span>
            </div>
          </section>
        </div>

        <div className={styles.sidebar}>
          <PricingSummary />
        </div>
      </div>
    </main>
  );
}
