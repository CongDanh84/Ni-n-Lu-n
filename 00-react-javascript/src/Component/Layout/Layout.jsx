import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Layout.css";

const NAV_ITEMS = {
  admin: [
    { icon: "ti-coffee", label: "Menu", path: "/admin/menu" },
    { icon: "ti-users", label: "Duyệt nhân viên", path: "/admin/approval" },
    { icon: "ti-chart-bar", label: "Thống kê", path: "/admin/revenue" },
  ],
  staff: [
    { icon: "ti-coffee", label: "Menu", path: "/staff/menu" },
    { icon: "ti-clipboard-list", label: "Nhận order", path: "/staff/orders" },
  ],
  customer: [
    { icon: "ti-coffee", label: "Menu", path: "/menu" },
    { icon: "ti-history", label: "Lịch sử đơn", path: "/orders/history" },
  ],
};

const ROLE_HOME = {
  admin: "/admin/menu",
  staff: "/staff/menu",
  customer: "/menu",
};

export default function Layout({ children, cartCount = 0 }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("access_token");
  let role = "customer";
  try {
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      role = payload.role || "customer";
    }
  } catch {}

  const navItems = NAV_ITEMS[role] || NAV_ITEMS.customer;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("pending_user_id");
    navigate("/login");
  };

  return (
    <div className="ec-layout">
      {/* Topbar */}
      <header className="ec-topbar">
        <button
          className="ec-topbar-btn"
          onClick={() => setOpen(true)}
          aria-label="Mở menu"
        >
          <i className="ti ti-menu-2" />
        </button>

        <button
          className="ec-topbar-logo"
          onClick={() => navigate(ROLE_HOME[role])}
        >
          Ên Coffee
        </button>

        <div className="ec-topbar-right">
          {role === "customer" && (
            <button
              className="ec-topbar-btn ec-cart-btn"
              onClick={() => navigate("/cart")}
              aria-label="Giỏ hàng"
            >
              <i className="ti ti-shopping-cart" />
              {cartCount > 0 && (
                <span className="ec-cart-badge">{cartCount}</span>
              )}
            </button>
          )}
          <button
            className="ec-topbar-btn"
            onClick={handleLogout}
            aria-label="Đăng xuất"
          >
            <i className="ti ti-logout" />
          </button>
        </div>
      </header>

      {/* Drawer overlay */}
      <div
        className={`ec-overlay${open ? " ec-overlay--visible" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar drawer */}
      <aside
        ref={drawerRef}
        className={`ec-drawer${open ? " ec-drawer--open" : ""}`}
        aria-label="Điều hướng"
      >
        <div className="ec-drawer-header">
          <span className="ec-drawer-logo">Ên Coffee</span>
          <button
            className="ec-drawer-close"
            onClick={() => setOpen(false)}
            aria-label="Đóng menu"
          >
            <i className="ti ti-x" />
          </button>
        </div>

        <div className="ec-drawer-role-badge">
          <i className={`ti ${role === "admin" ? "ti-shield-check" : role === "staff" ? "ti-id-badge" : "ti-user"}`} />
          <span>{role === "admin" ? "Quản trị viên" : role === "staff" ? "Nhân viên" : "Khách hàng"}</span>
        </div>

        <nav className="ec-drawer-nav">
          {navItems.map((item) => (
            <button
              key={item.path}
              className={`ec-drawer-item${location.pathname === item.path ? " ec-drawer-item--active" : ""}`}
              onClick={() => navigate(item.path)}
            >
              <i className={`ti ${item.icon}`} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button className="ec-drawer-logout" onClick={handleLogout}>
          <i className="ti ti-logout" />
          <span>Đăng xuất</span>
        </button>
      </aside>

      {/* Main content */}
      <main className="ec-main">{children}</main>
    </div>
  );
}