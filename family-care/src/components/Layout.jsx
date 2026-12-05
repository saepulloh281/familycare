import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";
import Icon from "./Icon";

const TABS = [
  ["/", "Beranda", "home"],
  ["/keluarga", "Keluarga", "users"],
  ["/riwayat", "Riwayat", "clock"],
];
const HALAMAN_SKRINING = ["/gula-darah", "/tekanan-darah", "/imt", "/dass21", "/apgar"];

export default function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isScreening = HALAMAN_SKRINING.includes(pathname);

  const keluar = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="shell lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="sidebar hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:self-start lg:min-h-screen" aria-label="Navigasi samping">
        <div className="sidebar-brand">
          <span className="logo"><Icon name="heart" size={22} /></span>
          <div>
            <span className="brand-name">Family Care</span>
            <p className="sidebar-tagline">Pantau kesehatan keluarga</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {TABS.map(([to, label, icon]) => (
            <NavLink key={to} to={to} end={to === "/"} className="sidebar-link">
              <Icon name={icon} size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <span className="avatar avatar-sm" aria-hidden="true">
              {(user?.nama || "U").charAt(0).toUpperCase()}
            </span>
            <div className="sidebar-user-meta">
              <p className="sidebar-user-name">{user?.nama || "Pengguna"}</p>
              <p className="sidebar-user-email">{user?.email || ""}</p>
            </div>
          </div>
          <button type="button" className="sidebar-logout" onClick={keluar}>
            Keluar
          </button>
        </div>
      </aside>

      <div className="shell-main">
        <header className="mobile-header flex lg:hidden items-center justify-between">
          <div className="mobile-brand flex items-center gap-2.5">
            <span className="logo logo-sm"><Icon name="heart" size={18} /></span>
            <span className="brand-name">Family Care</span>
          </div>
        </header>

        <main className={`app w-full max-w-7xl mx-auto ${isScreening ? "app-plain" : ""}`}>
          <Outlet />
        </main>
      </div>

      {!isScreening && (
        <nav className="bottom-nav lg:hidden" aria-label="Navigasi utama">
          <div className="bottom-nav-inner grid grid-cols-3 max-w-lg mx-auto">
            {TABS.map(([to, label, icon]) => (
              <NavLink key={to} to={to} end={to === "/"} className="flex flex-col items-center justify-center gap-1 py-2">
                <Icon name={icon} />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
