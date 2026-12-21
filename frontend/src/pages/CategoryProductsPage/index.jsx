import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryById } from '../../store/categoriesSlice';
import FilterBar from '../../components/FilterBar';
import ProductCard from '../../components/ProductCard';
import { filterAndSortProducts } from '../../utils/filterProducts';
import styles from '../MainPage/index.module.css';

export default function CategoryProductsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentCategory, categoryProducts } = useSelector((state) => state.categories);

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    dispatch(fetchCategoryById(id));
  }, [dispatch, id]);

  const filtered = filterAndSortProducts(categoryProducts, { minPrice, maxPrice, onlyDiscount, sortBy });

  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <h1 className="section-title">{currentCategory?.title || 'Category Products'}</h1>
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
      <div className={styles.grid4}>
        {filtered.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
