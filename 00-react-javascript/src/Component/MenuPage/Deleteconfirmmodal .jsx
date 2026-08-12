export default function DeleteConfirmModal({ open, item, onConfirm, onClose }) {
  if (!open || !item) return null;

  return (
    <div className="mp-modal-overlay" onClick={onClose}>
      <div className="mp-modal mp-modal--sm" onClick={(e) => e.stopPropagation()}>
        <div className="mp-modal-header">
          <h2>Xác nhận xoá</h2>
          <button className="mp-modal-close" onClick={onClose}>
            <i className="ti ti-x" />
          </button>
        </div>

        <div className="mp-modal-body">
          <div className="mp-delete-icon">
            <i className="ti ti-trash" />
          </div>
          <p className="mp-delete-msg">
            Bạn chắc chắn muốn xoá món <strong>{item.name}</strong>?
            <br />
            <span className="mp-delete-sub">Hành động này không thể hoàn tác.</span>
          </p>
        </div>

        <div className="mp-modal-footer">
          <button className="mp-btn-cancel" onClick={onClose}>Huỷ</button>
          <button className="mp-btn-danger" onClick={onConfirm}>
            <i className="ti ti-trash" /> Xoá
          </button>
        </div>
      </div>
    </div>
  );
}