import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../../store/productsSlice';
import { addToCart } from '../../store/cartSlice';
import { API_BASE_URL, getActualPrice, getDiscountPercent } from '../../utils/priceUtils';
import styles from './index.module.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedProduct, detailStatus } = useSelector((state) => state.products);
  const [count, setCount] = useState(1);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (detailStatus === 'failed') {
      navigate('/404', { replace: true });
    }
  }, [detailStatus, navigate]);

  if (!selectedProduct) return <div className="container" style={{ paddingTop: 40 }}>Loading...</div>;

  const actualPrice = getActualPrice(selectedProduct);
  const discount = getDiscountPercent(selectedProduct.price, selectedProduct.discont_price);

  const handleAdd = () => {
    dispatch(addToCart({
      id: selectedProduct.id,
      title: selectedProduct.title,
      price: selectedProduct.price,
      discont_price: selectedProduct.discont_price,
      image: selectedProduct.image,
      count
    }));
  };

  return (
    <div className="container">
      <div className={styles.wrap}>
        <img src={`${API_BASE_URL}${selectedProduct.image}`} alt={selectedProduct.title} className={styles.img} />
        <div>
          <h1 className={styles.title}>{selectedProduct.title}</h1>
          <div className={styles.priceRow}>
            <span className={styles.actual}>${actualPrice}</span>
            {discount > 0 && <span className={styles.old}>${selectedProduct.price}</span>}
            {discount > 0 && <span className={styles.badge}>-{discount}%</span>}
          </div>
          <div className={styles.controls}>
            <div className={styles.counter}>
              <button type="button" className={styles.cntBtn} onClick={() => setCount((c) => Math.max(1, c - 1))}>-</button>
              <span className={styles.cntVal}>{count}</span>
              <button type="button" className={styles.cntBtn} onClick={() => setCount((c) => c + 1)}>+</button>
            </div>
            <button type="button" className={styles.addBtn} onClick={handleAdd}>Add to cart</button>
          </div>
          <div className={styles.descTitle}>Description</div>
          <p className={styles.desc}>{selectedProduct.description}</p>
        </div>
      </div>
    </div>
  );
}
