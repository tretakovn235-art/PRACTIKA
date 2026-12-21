import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { fetchCategories } from '../../store/categoriesSlice';
import { fetchProducts } from '../../store/productsSlice';
import { API_BASE_URL } from '../../utils/priceUtils';
import ProductCard from '../../components/ProductCard';
import styles from './index.module.css';

export default function MainPage() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories.list);
  const products = useSelector((state) => state.products.items);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ mode: 'onBlur' });

  useEffect(() => {
    if (categories.length === 0) dispatch(fetchCategories());
    if (products.length === 0) dispatch(fetchProducts());
  }, [dispatch, categories.length, products.length]);

  const onSaleSubmit = async (data) => {
    const payload = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim()
    };
    const res = await fetch(`${API_BASE_URL}/sale/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      setSubmitted(true);
      reset();
    }
  };

  const saleItems = products.filter((p) => p.discont_price !== null).slice(0, 4);

  return (
    <div className="container">
      <section className={styles.banner}>
        <h1 className={styles.bannerTitle}>Amazing Discounts on Garden Products!</h1>
        <Link to="/sales" className={styles.ctaBtn}>Check out</Link>
      </section>

      <section>
        <div className={styles.sectionHeader}>
          <h2 className="section-title" style={{ marginBottom: 0 }}>Categories</h2>
          <Link to="/categories" className={styles.outlineBtn}>All categories</Link>
        </div>
        <div className={styles.grid4}>
          {categories.slice(0, 4).map((cat) => (
            <Link key={cat.id} to={`/categories/${cat.id}`} className={styles.catCard}>
              <img src={`${API_BASE_URL}${cat.image}`} alt={cat.title} className={styles.catImg} />
              <div>{cat.title}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.discountBox}>
        <div className={styles.discountTitle}>5% off on the first order</div>
        <form className={styles.form} onSubmit={handleSubmit(onSaleSubmit)} noValidate>
          <input
            className={styles.field}
            placeholder="Name"
            {...register('name', { required: 'Enter your name', minLength: { value: 2, message: 'Min 2 chars' } })}
          />
          {errors.name && <span className={styles.err}>{errors.name.message}</span>}

          <input
            className={styles.field}
            placeholder="Phone number"
            {...register('phone', {
              required: 'Enter phone number',
              pattern: { value: /^[0-9+()\s-]{7,20}$/, message: 'Invalid phone format' }
            })}
          />
          {errors.phone && <span className={styles.err}>{errors.phone.message}</span>}

          <input
            className={styles.field}
            placeholder="Email"
            {...register('email', {
              required: 'Enter email',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
            })}
          />
          {errors.email && <span className={styles.err}>{errors.email.message}</span>}

          <button type="submit" className={styles.submitBtn} disabled={isSubmitting || submitted}>
            {submitted ? 'Request Submitted' : 'Get a discount'}
          </button>
        </form>
      </section>

      <section>
        <div className={styles.sectionHeader}>
          <h2 className="section-title" style={{ marginBottom: 0 }}>Sale</h2>
          <Link to="/sales" className={styles.outlineBtn}>All sales</Link>
        </div>
        <div className={styles.grid4}>
          {saleItems.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
