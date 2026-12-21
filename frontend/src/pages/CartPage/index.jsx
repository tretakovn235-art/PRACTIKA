import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { updateCount, removeFromCart, clearCart } from '../../store/cartSlice';
import { API_BASE_URL, getActualPrice } from '../../utils/priceUtils';
import styles from './index.module.css';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [showModal, setShowModal] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ mode: 'onBlur' });

  const totalItems = items.reduce((sum, el) => sum + el.count, 0);
  const totalPrice = items.reduce((sum, el) => sum + getActualPrice(el) * el.count, 0);

  const onSubmit = async (data) => {
    const sanitized = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      products: items
    };
    const res = await fetch(`${API_BASE_URL}/order/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sanitized)
    });
    if (res.ok) {
      dispatch(clearCart());
      reset();
      setShowModal(true);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <h1 className="section-title">Shopping cart</h1>
      {items.length === 0 ? (
        <div>
          <p style={{ marginBottom: 20 }}>Looks like you have no items in your basket currently.</p>
          <Link to="/products" className={styles.orderBtn} style={{ display: 'inline-block' }}>Continue Shopping</Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.list}>
            {items.map((item) => (
              <div key={item.id} className={styles.item}>
                <img src={`${API_BASE_URL}${item.image}`} alt={item.title} className={styles.img} />
                <div className={styles.info}>
                  <div className={styles.itemHeader}>
                    <span>{item.title}</span>
                    <button type="button" className={styles.delBtn} onClick={() => dispatch(removeFromCart(item.id))}>✕</button>
                  </div>
                  <div className={styles.bottomRow}>
                    <div className={styles.counter}>
                      <button type="button" className={styles.cntBtn} onClick={() => dispatch(updateCount({ id: item.id, delta: -1 }))}>-</button>
                      <span className={styles.cntVal}>{item.count}</span>
                      <button type="button" className={styles.cntBtn} onClick={() => dispatch(updateCount({ id: item.id, delta: 1 }))}>+</button>
                    </div>
                    <span className={styles.price}>${(getActualPrice(item) * item.count).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.orderBox}>
            <div className={styles.orderTitle}>Order details</div>
            <div style={{ color: 'var(--text-muted)', marginBottom: 8 }}>{totalItems} items</div>
            <div className={styles.summaryRow}>
              <span style={{ fontSize: 20, color: 'var(--text-muted)' }}>Total</span>
              <span className={styles.totalSum}>${totalPrice.toFixed(2)}</span>
            </div>

            <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
              <input
                className={styles.input}
                placeholder="Name"
                {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Min 2 characters' } })}
              />
              {errors.name && <span className={styles.err}>{errors.name.message}</span>}

              <input
                className={styles.input}
                placeholder="Phone number"
                {...register('phone', {
                  required: 'Phone is required',
                  pattern: { value: /^[0-9+()\s-]{7,20}$/, message: 'Invalid phone number' }
                })}
              />
              {errors.phone && <span className={styles.err}>{errors.phone.message}</span>}

              <input
                className={styles.input}
                placeholder="Email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' }
                })}
              />
              {errors.email && <span className={styles.err}>{errors.email.message}</span>}

              <button type="submit" className={styles.orderBtn} disabled={isSubmitting || items.length === 0}>
                {isSubmitting ? 'Sending...' : 'Order'}
              </button>
            </form>
          </div>
        </div>
      )}

      {showModal && (
        <div className={styles.backdrop} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.closeModal} onClick={() => setShowModal(false)}>✕</button>
            <h2 style={{ marginBottom: 12 }}>Congratulations!</h2>
            <p>Your order has been successfully placed on the website. A manager will contact you shortly to confirm your order.</p>
          </div>
        </div>
      )}
    </div>
  );
}
