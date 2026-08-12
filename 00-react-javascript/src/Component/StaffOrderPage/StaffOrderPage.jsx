import UseStaffOrder from '../../Hook/UseStaffOrder';
import './StaffOrderPage.css';
import { useState } from 'react';

const STATUS_TABS = ['', 'pending', 'making', 'done', 'paid'];
const STATUS_LABEL = {
  '':      'Tất cả',
  pending: 'Chờ pha chế',
  making:  'Đang pha chế',
  done:    'Hoàn thành',
  paid:    'Đã thanh toán',
};
const NEXT_BTN = {
  pending: 'Bắt đầu pha',
  making:  'Hoàn thành',
  // done: bỏ khỏi đây vì xử lý riêng bằng modal
};

const StaffOrderPage = () => {
  const { orders, loading, newOrderAlert, moveNext } = UseStaffOrder();
  const [activeTab, setActiveTab] = useState('');
  const [payModal, setPayModal] = useState(null); // order đang chờ chọn TT

  const filtered = activeTab
    ? orders.filter(o => o.status === activeTab)
    : orders;

  const handlePay = async (paymentMethod) => {
    await moveNext(payModal._id, payModal.status, paymentMethod);
    setPayModal(null);
  };

  return (
    <div className="staff-order-page">
      {newOrderAlert && (
        <div className="new-order-alert">🔔 Có đơn hàng mới!</div>
      )}

      <h2>Quản lý đơn hàng</h2>

      <div className="status-tabs">
        {STATUS_TABS.map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {STATUS_LABEL[tab]}
          </button>
        ))}
      </div>

      {loading && <div className="loading">Đang tải...</div>}

      <div className="order-grid">
        {filtered.map(order => (
          <div key={order._id} className={`order-card status-${order.status}`}>
            <div className="order-card-header">
              <span className="order-id">#{order._id.slice(-6).toUpperCase()}</span>
              <span className="order-customer">
                {order.customer?.fullname || order.customer?.username}
              </span>
            </div>

            <ul className="order-items">
              {order.items.map((item, i) => (
                <li key={i}>{item.name} × {item.quantity}</li>
              ))}
            </ul>

            {order.note && <p className="order-note">📝 {order.note}</p>}

            <div className="order-card-footer">
              <span className="order-total">{order.totalPrice.toLocaleString()}đ</span>

              {/* pending / making → next bình thường */}
              {NEXT_BTN[order.status] && (
                <button
                  className="btn-next"
                  onClick={() => moveNext(order._id, order.status)}
                >
                  {NEXT_BTN[order.status]}
                </button>
              )}

              {/* done → mở modal chọn thanh toán */}
              {order.status === 'done' && (
                <button
                  className="btn-next"
                  onClick={() => setPayModal(order)}
                >
                  Thu tiền
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal chọn phương thức thanh toán */}
      {payModal && (
        <div className="modal-overlay" onClick={() => setPayModal(null)}>
          <div className="pay-modal" onClick={e => e.stopPropagation()}>
            <h5>Chọn phương thức thanh toán</h5>
            <p>Đơn <strong>#{payModal._id.slice(-6).toUpperCase()}</strong></p>
            <p>Tổng tiền: <strong>{payModal.totalPrice.toLocaleString()}đ</strong></p>
            <div className="pay-modal-btns">
              <button className="btn-cash" onClick={() => handlePay('cash')}>
                💵 Tiền mặt
              </button>
              <button className="btn-qr" onClick={() => handlePay('qr')}>
                📱 Chuyển khoản QR
              </button>
            </div>
            <button className="btn-cancel-modal" onClick={() => setPayModal(null)}>
              Huỷ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffOrderPage;