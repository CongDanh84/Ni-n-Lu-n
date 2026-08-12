    import "./MenuCard.css";

    const CATEGORY_LABEL = {
    coffee: "Coffee", tea: "Tea", juice: "Juice", cake: "Cake", other: "Other",
    };

    export default function MenuCard({ item, role, onAdd, onEdit, onDelete, onToggle }) {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || "";
    const imgSrc = item.image ? `${backendUrl}${item.image}` : null;

    return (
        <div className={`mc-card${!item.isAvailable ? " mc-card--off" : ""}`}>
        {/* Image */}
        <div className="mc-img">
            {imgSrc ? (
            <img src={imgSrc} alt={item.name} loading="lazy" />
            ) : (
            <div className="mc-img-placeholder">
                <i className="ti ti-coffee" />
            </div>
            )}
            <span className="mc-cat-badge">{CATEGORY_LABEL[item.category] || item.category}</span>
            {!item.isAvailable && <div className="mc-sold-overlay">Hết hàng</div>}
        </div>

        {/* Body */}
        <div className="mc-body">
            <h3 className="mc-name">{item.name}</h3>
            {item.description && (
            <p className="mc-desc">{item.description}</p>
            )}

            <div className="mc-footer">
            <span className="mc-price">
                {item.price.toLocaleString("vi-VN")}đ
            </span>

            {/* Customer / Staff: nút thêm vào giỏ */}
            {(role === "customer") && (
                <button
                className="mc-btn mc-btn--add"
                onClick={() => onAdd && onAdd(item)}
                disabled={!item.isAvailable}
                aria-label={`Thêm ${item.name} vào giỏ`}
                >
                <i className="ti ti-plus" />
                </button>
            )}

            {/* Staff: xem nhưng không thêm */}
            {role === "staff" && (
                <button
                className="mc-btn mc-btn--edit"
                onClick={() => onEdit && onEdit(item)}
                aria-label={`Sửa ${item.name}`}
                >
                <i className="ti ti-edit" />
                </button>
            )}

            {/* Admin: toggle + edit + delete */}
            {role === "admin" && (
                <div className="mc-admin-actions">
                <button
                    className={`mc-btn mc-btn--toggle${item.isAvailable ? "" : " mc-btn--toggle-off"}`}
                    onClick={() => onToggle && onToggle(item)}
                    title={item.isAvailable ? "Tắt món" : "Bật món"}
                >
                    <i className={`ti ${item.isAvailable ? "ti-eye" : "ti-eye-off"}`} />
                </button>
                <button
                    className="mc-btn mc-btn--edit"
                    onClick={() => onEdit && onEdit(item)}
                    aria-label="Sửa"
                >
                    <i className="ti ti-edit" />
                </button>
                <button
                    className="mc-btn mc-btn--delete"
                    onClick={() => onDelete && onDelete(item)}
                    aria-label="Xoá"
                >
                    <i className="ti ti-trash" />
                </button>
                </div>
            )}
            </div>
        </div>
        </div>
    );
    }