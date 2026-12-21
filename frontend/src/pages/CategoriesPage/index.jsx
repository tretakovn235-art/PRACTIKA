import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../store/categoriesSlice';
import { API_BASE_URL } from '../../utils/priceUtils';
import styles from '../MainPage/index.module.css';

export default function CategoriesPage() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories.list);

  useEffect(() => {
    if (categories.length === 0) dispatch(fetchCategories());
  }, [dispatch, categories.length]);

  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <h1 className="section-title">Categories</h1>
      <div className={styles.grid4}>
        {categories.map((cat) => (
          <Link key={cat.id} to={`/categories/${cat.id}`} className={styles.catCard}>
            <img src={`${API_BASE_URL}${cat.image}`} alt={cat.title} className={styles.catImg} />
            <div>{cat.title}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
