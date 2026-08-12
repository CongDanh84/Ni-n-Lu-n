import { useState, useEffect } from "react";
import Layout from "../Layout/Layout";
import MenuCard from "../MenuCard/MenuCard";
import MenuFormModal from "../MenuCard/MenuFormModal";
import DeleteConfirmModal from "./Deleteconfirmmodal ";
import { useMenu } from "../../Hook/UseMenu";
import { useCart } from "../../Hook/UseCart";
import { useToast } from "../../Hook/UseToast";
import "./MenuPage.css";

const CATEGORIES = [
  { key: "all",    label: "Tất cả" },
  { key: "coffee", label: "Coffee" },
  { key: "tea",    label: "Tea" },
  { key: "juice",  label: "Juice" },
  { key: "cake",   label: "Cake" },
  { key: "other",  label: "Other" },
];

function getRole() {
  try {
    const token = localStorage.getItem("access_token");
    if (!token) return "customer";
    return JSON.parse(atob(token.split(".")[1])).role || "customer";
  } catch { return "customer"; }
}

export default function MenuPage() {
  const role = getRole();

  const { items, loading, fetchMenu, createMenu, updateMenu, deleteMenu, toggleMenu } = useMenu();
  const { cart, cartCount, addToCart } = useCart();
  const { toast, showToast } = useToast();

  const [category, setCategory]       = useState("all");
  const [search, setSearch]           = useState("");
  const [modalOpen, setModalOpen]     = useState(false);
  const [editItem, setEditItem]       = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => { fetchMenu(); }, [fetchMenu]);

  const filtered = items.filter((it) => {
    const matchCat    = category === "all" || it.category === category;
    const matchSearch = it.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const openCreate = () => { setEditItem(null); setModalOpen(true); };
  const openEdit   = (item) => { setEditItem(item); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditItem(null); };

  const handleSave = async (formData, id) => {
    if (id) {
      await updateMenu(id, formData);
      showToast("Cập nhật món thành công");
    } else {
      await createMenu(formData);
      showToast("Thêm món thành công");
    }
    closeModal();
    fetchMenu();
  };

  const handleDelete = async () => {
    await deleteMenu(deleteTarget._id);
    showToast("Đã xoá món");
    setDeleteTarget(null);
    fetchMenu();
  };

  const handleToggle = async (item) => {
    await toggleMenu(item._id);
    fetchMenu();
  };

  const handleAdd = (item) => {
    addToCart(item);
    showToast(`Đã thêm "${item.name}" vào giỏ`);
  };

  return (
    <Layout cartCount={cartCount}>
      <div className="mp-page">
        {/* Header */}
        <div className="mp-header">
          <h1 className="mp-title">Menu</h1>

          <div className="mp-header-row">
            <div className="mp-search-wrap">
              <i className="ti ti-search mp-search-icon" />
              <input
                className="mp-search"
                placeholder="Tìm món..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button className="mp-search-clear" onClick={() => setSearch("")}>
                  <i className="ti ti-x" />
                </button>
              )}
            </div>

            {role === "admin" && (
              <button className="mp-add-btn" onClick={openCreate}>
                <i className="ti ti-plus" /><span>Thêm món</span>
              </button>
            )}
          </div>

          <div className="mp-cats">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                className={`mp-cat${category === c.key ? " mp-cat--active" : ""}`}
                onClick={() => setCategory(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="mp-loading">
            <div className="mp-spinner" />
            <span>Đang tải menu...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mp-empty">
            <i className="ti ti-coffee-off" />
            <p>Không có món nào</p>
          </div>
        ) : (
          <div className="mp-grid">
            {filtered.map((item) => (
              <MenuCard
                key={item._id}
                item={item}
                role={role}
                onAdd={handleAdd}
                onEdit={openEdit}
                onDelete={setDeleteTarget}
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <MenuFormModal
        open={modalOpen}
        editItem={editItem}
        onSave={handleSave}
        onClose={closeModal}
      />

      <DeleteConfirmModal
        open={!!deleteTarget}
        item={deleteTarget}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />

      {/* Toast */}
      {toast && (
        <div className={`mp-toast mp-toast--${toast.type}`}>
          <i className={`ti ${toast.type === "error" ? "ti-alert-circle" : "ti-circle-check"}`} />
          {toast.msg}
        </div>
      )}
    </Layout>
  );
}