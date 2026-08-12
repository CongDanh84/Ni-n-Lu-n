import { useNavigate } from 'react-router-dom';
import {useCart} from '../../Hook/UseCart';
import UseOrder from '../../Hook/UseOrder';
import { useState } from 'react';
import './CartPage.css';

const CartPage = () => {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const { placeOrder } = UseOrder();
  const [note, setNote]       = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleOrder = async () => {
    if (!cart.length) return;
    setLoading(true);

    const items = cart.map(i => ({
      menuItem: i._id,
      name:     i.name,
      price:    i.price,
      quantity: i.qty,
    }));

    const result = await placeOrder({ items, note });
    setLoading(false);

    if (result.EC === 0) {
      clearCart();
      navigate('/orders/history');
    }
  };

  if (!cart.length) return (
    <div className="cart-empty">
      <p>Giỏ hàng trống!</p>
      <button onClick={() => navigate('/menu')}>Quay lại menu</button>
    </div>
  );

  return (
    <div className="cart-page">
      <h2>Giỏ hàng</h2>

      <ul className="cart-list">
        {cart.map(item => (
          <li key={item._id} className="cart-item">
            <span className="cart-item-name">{item.name}</span>
            <div className="cart-item-controls">
              <button onClick={() => updateQty(item._id, item.qty - 1)}>−</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
            </div>
            <span className="cart-item-price">
              {(item.price * item.qty).toLocaleString()}đ
            </span>
            <button className="btn-remove" onClick={() => removeFromCart(item._id)}>✕</button>
          </li>
        ))}
      </ul>

      <textarea
        className="cart-note"
        placeholder="Ghi chú cho đơn hàng..."
        value={note}
        onChange={e => setNote(e.target.value)}
        rows={3}
      />

      <div className="cart-footer">
        <span className="cart-total">Tổng: {cartTotal.toLocaleString()}đ</span>
        <button
          className="btn-order"
          onClick={handleOrder}
          disabled={loading}
        >
          {loading ? 'Đang đặt...' : 'Đặt hàng'}
        </button>
      </div>
    </div>
  );
};

export default CartPage;