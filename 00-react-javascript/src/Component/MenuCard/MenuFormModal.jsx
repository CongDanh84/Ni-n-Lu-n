import { useState, useEffect } from "react";

const EMPTY_FORM = {
  name: "", price: "", description: "",
  category: "coffee", isAvailable: true, image: null,
};

export default function MenuFormModal({ open, editItem, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Sync form mỗi lần mở modal hoặc đổi editItem
  useEffect(() => {
    if (!open) return;
    if (editItem) {
      setForm({
        name: editItem.name,
        price: editItem.price,
        description: editItem.description || "",
        category: editItem.category,
        isAvailable: editItem.isAvailable,
        image: null,
      });
      const backendUrl = import.meta.env.VITE_BACKEND_URL || "";
      setPreview(editItem.image ? `${backendUrl}${editItem.image}` : null);
    } else {
      setForm(EMPTY_FORM);
      setPreview(null);
    }
    setError("");
  }, [open, editItem]);

  if (!open) return null;

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    set("image", file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    setError("");
    if (!form.name.trim()) { setError("Vui lòng nhập tên món"); return; }
    if (!form.price || Number(form.price) <= 0) { setError("Vui lòng nhập giá hợp lệ"); return; }

    const fd = new FormData();
    fd.append("name", form.name.trim());
    fd.append("price", Number(form.price));
    fd.append("description", form.description);
    fd.append("category", form.category);
    fd.append("isAvailable", form.isAvailable);
    if (form.image) fd.append("image", form.image);

    setSaving(true);
    try {
      await onSave(fd, editItem?._id);
    } catch (e) {
      setError(e.message || "Lỗi, thử lại sau");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mp-modal-overlay" onClick={onClose}>
      <div className="mp-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="mp-modal-header">
          <h2>{editItem ? "Sửa món" : "Thêm món mới"}</h2>
          <button className="mp-modal-close" onClick={onClose}>
            <i className="ti ti-x" />
          </button>
        </div>

        {/* Body */}
        <div className="mp-modal-body">
          {/* Image upload */}
          <label className="mp-img-upload">
            {preview ? (
              <img src={preview} alt="preview" className="mp-img-preview" />
            ) : (
              <div className="mp-img-placeholder">
                <i className="ti ti-camera-plus" />
                <span>Chọn ảnh</span>
              </div>
            )}
            <input type="file" accept="image/*" onChange={handleFile} hidden />
          </label>

          {error && (
            <div className="mp-form-error">
              <i className="ti ti-alert-circle" /> {error}
            </div>
          )}

          <div className="mp-form-grid">
            <div className="mp-field mp-field--full">
              <label>Tên món <span className="mp-req">*</span></label>
              <input
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="VD: Cà phê sữa đá"
              />
            </div>

            <div className="mp-field">
              <label>Giá (đ) <span className="mp-req">*</span></label>
              <input
                type="number" min="0"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                placeholder="35000"
              />
            </div>

            <div className="mp-field">
              <label>Danh mục</label>
              <select value={form.category} onChange={(e) => set("category", e.target.value)}>
                <option value="coffee">Coffee</option>
                <option value="tea">Tea</option>
                <option value="juice">Juice</option>
                <option value="cake">Cake</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="mp-field mp-field--full">
              <label>Mô tả</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Mô tả ngắn về món..."
              />
            </div>

            <div className="mp-field mp-field--full">
              <label className="mp-toggle-label">
                <span>Còn phục vụ</span>
                <div
                  className={`mp-toggle${form.isAvailable ? " mp-toggle--on" : ""}`}
                  onClick={() => set("isAvailable", !form.isAvailable)}
                >
                  <div className="mp-toggle-thumb" />
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mp-modal-footer">
          <button className="mp-btn-cancel" onClick={onClose}>Huỷ</button>
          <button className="mp-btn-save" onClick={handleSave} disabled={saving}>
            {saving && <div className="mp-spinner mp-spinner--sm" />}
            {saving ? "Đang lưu..." : editItem ? "Cập nhật" : "Thêm món"}
          </button>
        </div>
      </div>
    </div>
  );
}