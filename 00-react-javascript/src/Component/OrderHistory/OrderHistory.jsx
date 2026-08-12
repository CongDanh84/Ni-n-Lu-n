import UseOrder from '../../Hook/UseOrder';
import './OrderHistory.css';

const STATUS_LABEL = {
  pending: { text: 'Chờ pha chế',   color: '#E8834A' },
  making:  { text: 'Đang pha chế',  color: '#3D7EBF' },
  done:    { text: 'Hoàn thành',    color: '#4CAF50' },
  paid:    { text: 'Đã thanh toán', color: '#9E9E9E' },
};

// Thông tin VietQR
const BANK    = 'MB';
const STK     = '0393384421';
const ACCOUNT = 'Doan Cong Danh';

const OrderHistory = () => {
  const { orders, loading, cancelOrder } = UseOrder();

  if (loading) return <div className="loading">Đang tải...</div>;

  return (
    <div className="order-history">
      <h2>Lịch sử đơn hàng</h2>

      {!orders.length && <p className="empty">Bạn chưa có đơn nào.</p>}

      {orders.map(order => {
        const s = STATUS_LABEL[order.status];
        const showQR = order.paymentMethod === 'qr' && order.status === 'paid';
        const qrUrl  = `https://img.vietqr.io/image/${BANK}-${STK}-compact2.png`
                     + `?amount=${order.totalPrice}`
                     + `&addInfo=EnCoffee ${order._id.slice(-6).toUpperCase()}`
                     + `&accountName=${encodeURIComponent(ACCOUNT)}`;

        return (
          <div key={order._id} className="order-card">
            <div className="order-card-header">
              <span className="order-id">#{order._id.slice(-6).toUpperCase()}</span>
              <span className="order-status" style={{ color: s.color }}>{s.text}</span>
            </div>

            <ul className="order-items">
              {order.items.map((item, i) => (
                <li key={i}>
                  {item.name} × {item.quantity}
                  <span>{(item.price * item.quantity).toLocaleString()}đ</span>
                </li>
              ))}
            </ul>

            {order.note && <p className="order-note">📝 {order.note}</p>}

            {/* QR thanh toán */}
            {showQR && (
              <div className="qr-section">
                <p>Quét mã để thanh toán:</p>
                <img src={qrUrl} alt="QR thanh toán" width={200} />
                <p className="qr-amount">{order.totalPrice.toLocaleString()}đ</p>
              </div>
            )}

            <div className="order-card-footer">
              <span className="order-total">{order.totalPrice.toLocaleString()}đ</span>
              {order.status === 'pending' && (
                <button className="btn-cancel" onClick={() => cancelOrder(order._id)}>
                  Huỷ đơn
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrderHistory;