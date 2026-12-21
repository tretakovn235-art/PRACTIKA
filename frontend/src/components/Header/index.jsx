import { NavLink, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './index.module.css';

export default function Header() {
  const items = useSelector((state) => state.cart.items);
  const totalCount = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoBadge}>GC</span>
          <span>Garden Center</span>
        </Link>
        <nav className={styles.nav}>
          <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : '')}>Main Page</NavLink>
          <NavLink to="/categories" className={({ isActive }) => (isActive ? styles.active : '')}>Categories</NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? styles.active : '')}>All products</NavLink>
          <NavLink to="/sales" className={({ isActive }) => (isActive ? styles.active : '')}>All sales</NavLink>
        </nav>
        <Link to="/cart" className={styles.cartLink}>
          <span>Cart</span>
          <span className={styles.badge}>{totalCount}</span>
        </Link>
      </div>
    </header>
  );
}
