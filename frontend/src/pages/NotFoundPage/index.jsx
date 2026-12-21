import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: 120, fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>404</div>
      <h1 className="section-title" style={{ marginTop: 16 }}>Page Not Found</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>
        We are sorry, the page you requested could not be found. Please go back to the homepage.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          background: 'var(--primary)',
          color: '#fff',
          padding: '14px 36px',
          borderRadius: 8,
          fontWeight: 700
        }}
      >
        Go Home
      </Link>
    </div>
  );
}
