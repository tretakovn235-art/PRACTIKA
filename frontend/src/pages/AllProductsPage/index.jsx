import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/productsSlice';
import FilterBar from '../../components/FilterBar';
import ProductCard from '../../components/ProductCard';
import { filterAndSortProducts } from '../../utils/filterProducts';
import styles from '../MainPage/index.module.css';

export default function AllProductsPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    if (items.length === 0) dispatch(fetchProducts());
  }, [dispatch, items.length]);

  const filtered = filterAndSortProducts(items, { minPrice, maxPrice, onlyDiscount, sortBy });

  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <h1 className="section-title">All products</h1>
      <FilterBar
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        onlyDiscount={onlyDiscount}
        setOnlyDiscount={setOnlyDiscount}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      {status === 'loading' && <p>Loading products...</p>}
      {status === 'failed' && <p style={{ color: 'crimson' }}>{error}</p>}
      <div className={styles.grid4}>
        {filtered.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
