import styles from './index.module.css';

export default function FilterBar({
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  onlyDiscount,
  setOnlyDiscount,
  sortBy,
  setSortBy,
  hideDiscountCheckbox = false
}) {
  return (
    <div className={styles.bar}>
      <div className={styles.group}>
        <span>Price</span>
        <input
          type="number"
          placeholder="from"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className={styles.input}
        />
        <input
          type="number"
          placeholder="to"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className={styles.input}
        />
      </div>

      {!hideDiscountCheckbox && (
        <label className={styles.group}>
          <span>Discounted items</span>
          <input
            type="checkbox"
            checked={onlyDiscount}
            onChange={(e) => setOnlyDiscount(e.target.checked)}
            className={styles.checkbox}
          />
        </label>
      )}

      <div className={styles.group}>
        <span>Sorted</span>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={styles.select}>
          <option value="default">by default</option>
          <option value="price_asc">price: low-high</option>
          <option value="price_desc">price: high-low</option>
          <option value="title_asc">title: A-Z</option>
        </select>
      </div>
    </div>
  );
}
