'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Sidebar from '../Sidebar/Sidebar';
import LoginModal from '../Modals/LoginModal';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [languages, setLanguages] = useState([]);
  const [currencies, setCurrencies] = useState([]);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=languages,currencies')
      .then(res => res.json())
      .then(data => {
        const langSet = new Set();
        const currSet = new Set();
        data.forEach(country => {
          if (country.languages) {
            Object.values(country.languages).forEach(lang => langSet.add(lang));
          }
          if (country.currencies) {
            Object.values(country.currencies).forEach(curr => currSet.add(curr.symbol ? `${curr.symbol} ${curr.name}` : curr.name));
          }
        });
        setLanguages(Array.from(langSet).sort());
        setCurrencies(Array.from(currSet).sort());
      })
      .catch(console.error);
  }, []);
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          pitch<span>experiences</span>
        </Link>
        <div className={styles.navActions}>
          <div className={styles.currencySelector}>
            <select className={styles.langSelect} defaultValue="English">
              <option value="English">EN</option>
              {languages.map(lang => (
                lang !== 'English' && <option key={lang} value={lang}>{lang.substring(0,2).toUpperCase()} ({lang})</option>
              ))}
            </select>
          </div>
          <div className={styles.currencySelector}>
            <select className={styles.langSelect} defaultValue="£ British Pound">
              <option value="£ British Pound">£</option>
              {currencies.map(curr => {
                if (curr !== '£ British Pound' && curr.includes('£') === false) {
                  return <option key={curr} value={curr}>{curr.split(' ')[0]}</option>;
                }
                return null;
              })}
            </select>
          </div>
          <button className={styles.loginBtn} onClick={() => setLoginModalOpen(true)}>Login</button>
          <button className={styles.menuBtn} onClick={() => setSidebarOpen(true)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </nav>
  );
}
