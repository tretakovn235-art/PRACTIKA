import styles from './index.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.label}>Phone</div>
            <div className={styles.value}>+7 (499) 350-66-04</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Socials</div>
            <div className={styles.value}>Telegram / WhatsApp / VK</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Address</div>
            <div className={styles.value}>Dubininskaya Ulitsa, 96, Moscow</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Working Hours</div>
            <div className={styles.value}>24 hours a day</div>
          </div>
        </div>
        <div className={styles.mapBox}>
          <div>
            <strong>Garden Center — Flagship Store</strong>
            <p>Dubininskaya Ulitsa, 96, Moscow • Metro Tulskaya (5 min walk)</p>
          </div>
          <span className={styles.mapBadge}>Open 24/7</span>
        </div>
      </div>
    </footer>
  );
}
