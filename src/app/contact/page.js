'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function ContactPage() {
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
      <div className={styles.container}>
        <div className={styles.leftCol}>
          <div className={styles.logo}>
            pitch<span>international</span>
          </div>
          <div className={styles.textContent}>
            <h1 className={styles.title}>Contact us</h1>
            <p className={styles.desc}>
              You can reach us via email, phone, or by submitting the form below. We'll respond shortly.
            </p>
            
            <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--text-dark)' }}>
              <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.125rem', fontWeight: '500' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> 
                +44 (0) 20 8943 2828
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.125rem', fontWeight: '500' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> 
                enquiries@pitchexperiences.com
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.125rem', fontWeight: '500' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> 
                London, United Kingdom
              </p>
            </div>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Get in touch</h2>
            <p className={styles.formSubtitle}>Send us your enquiry and we'll get back to you.</p>

            <form className={styles.form}>
              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label>NAME</label>
                  <input type="text" className={styles.input} />
                </div>
                <div className={styles.formGroup}>
                  <label>SURNAME</label>
                  <input type="text" className={styles.input} />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label>PHONE NUMBER</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <select className={styles.input} style={{ width: '100px' }} defaultValue="+27">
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
                  <label>DATE OF BIRTH</label>
                  <input type="text" placeholder="DD / MM / YYYY" className={styles.input} />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>EMAIL</label>
                <input type="email" className={styles.input} />
              </div>

              <div className={styles.formGroup}>
                <label>ENQUIRY MESSAGE</label>
                <textarea 
                  placeholder="Start typing here..." 
                  className={styles.textarea}
                  rows={4}
                ></textarea>
              </div>

              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input type="checkbox" />
                  <span>I am a personal/executive assistant.</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input type="checkbox" />
                  <span>I agree for Pitch Experiences to use my data as per their Privacy Policy.</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input type="checkbox" />
                  <span>I would like to be contacted about exclusive events, unique offers, and sporting experiences.</span>
                </label>
              </div>

              <button type="button" className={`btn-primary ${styles.submitBtn}`}>
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
