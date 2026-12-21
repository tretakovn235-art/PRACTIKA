import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/productsSlice';
import FilterBar from '../../components/FilterBar';
import ProductCard from '../../components/ProductCard';
import { filterAndSortProducts } from '../../utils/filterProducts';
import styles from '../MainPage/index.module.css';

export default function SaleProductsPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.products.items);

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    if (items.length === 0) dispatch(fetchProducts());
  }, [dispatch, items.length]);

  const saleOnly = items.filter((p) => p.discont_price !== null);
  const filtered = filterAndSortProducts(saleOnly, { minPrice, maxPrice, onlyDiscount: true, sortBy });

  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <h1 className="section-title">Discounted items</h1>
      <FilterBar
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        onlyDiscount={true}
        setOnlyDiscount={() => {}}
        sortBy={sortBy}
        setSortBy={setSortBy}
        hideDiscountCheckbox={true}
      />
      <div className={styles.grid4}>
        {filtered.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
