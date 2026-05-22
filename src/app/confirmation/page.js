'use client';
import styles from './page.module.css';

export default function ConfirmationPage() {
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
          <h1 className={styles.title}>Package 1</h1>
        </div>
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.backLink}>&larr; HOME</div>
        
        <h2 className={styles.successMessage}>Your booking has been confirmed!</h2>

        <div className={styles.receiptBox}>
          <div className={styles.receiptIcon}>✅</div>
          <div>
            <div className={styles.amount}>£ 1840.00</div>
            <div className={styles.amountLabel}>Total amount paid</div>
          </div>
        </div>

        <div className={styles.ticketSection}>
          <div className={styles.ticketHeader}>
            <div className={styles.eventInfo}>
              <span className={styles.eventDate}>SUN, 24 MAY - NATIONS CUP - FRANCE VS NEW ZEALAND</span>
              <span className={styles.ref}>Booking reference: ABC123</span>
            </div>
            <div className={styles.actions}>
              <button>📅 Add to calendar</button>
              <button>⬇️ Download</button>
              <button>✉️ Email</button>
              <button>🖨️ Print</button>
            </div>
          </div>

          <div className={styles.digitalTicket}>
            <div className={styles.ticketLeft}>
              <div className={styles.logo}>RUGBY WORLD CUP</div>
              <div className={styles.matchDetails}>
                <h3>France vs New Zealand</h3>
                <p>Nations Cup 2026</p>
              </div>
            </div>
            <div className={styles.ticketRight}>
              <div className={styles.grid}>
                <div><label>Date</label><p>Thu, 02 Apr 2025</p></div>
                <div><label>Category</label><p>Upper stands</p></div>
                <div><label>Gates open</label><p>14:20</p></div>
                <div><label>Kick-off</label><p>17:20</p></div>
              </div>
              <div className={styles.seatGrid}>
                <div><label>Gate</label><p>3</p></div>
                <div><label>Stair</label><p>28</p></div>
                <div><label>Level</label><p>6</p></div>
                <div><label>Aisle</label><p>612</p></div>
                <div><label>Block</label><p>U13</p></div>
                <div><label>Row</label><p>18</p></div>
              </div>
              <div className={styles.barcode}>
                ||| |||| |||||| || ||| || ||| ||||
                <span>59612981249867</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
