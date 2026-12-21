import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { API_BASE_URL, getActualPrice, getDiscountPercent } from '../../utils/priceUtils';
import styles from './index.module.css';

export default function ProductCard({ item }) {
  const dispatch = useDispatch();
  const actualPrice = getActualPrice(item);
  const discount = getDiscountPercent(item.price, item.discont_price);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      discont_price: item.discont_price,
      image: item.image,
      count: 1
    }));
  };

  return (
    <Link to={`/products/${item.id}`} className={styles.card}>
      <div className={styles.imgWrap}>
        <img src={`${API_BASE_URL}${item.image}`} alt={item.title} className={styles.img} />
        {discount > 0 && <span className={styles.discount}>-{discount}%</span>}
        <button type="button" className={styles.addBtn} onClick={handleAdd}>
          Add to cart
        </button>
      </div>
      <div className={styles.body}>
        <div className={styles.title}>{item.title}</div>
        <div className={styles.prices}>
          <span className={styles.actual}>${actualPrice}</span>
          {discount > 0 && <span className={styles.old}>${item.price}</span>}
        </div>
      </div>
    </Link>
  );
}
