import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";
import useMembers from "../hooks/useMembers";
import useRiwayat from "../hooks/useRiwayat";
import Icon from "../components/Icon";

const MENU = [
  ["/gula-darah", "drop", "Gula Darah", "Acuan PERKENI 2021"],
  ["/tekanan-darah", "heart", "Tekanan Darah", "Acuan PERHI 2019"],
  ["/imt", "scale", "Indeks Massa Tubuh", "Berat dan tinggi badan"],
  ["/dass21", "smile", "Kesehatan Psikologis", "DASS-21: depresi, cemas, stres"],
  ["/apgar", "home", "Fungsi Keluarga", "Family APGAR"],
];

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { members } = useMembers();
  const { riwayat } = useRiwayat();
  const namaDepan = user?.nama?.split(" ")[0] || "Pengguna";

  const keluar = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <section className="page-home">
      <div className="hero">
        <div className="hero-copy">
          <p className="hero-kicker">Family Care</p>
          <h1>Halo, {namaDepan}</h1>
          <p>Anda memantau {members.length} anggota keluarga dan sudah menyimpan {riwayat.length} hasil skrining.</p>
          <div className="hero-actions">
            <Link to="/riwayat" className="btn-light">Lihat riwayat</Link>
            <Link to="/keluarga" className="btn-ghost-light">Kelola anggota</Link>
          </div>
        </div>
        <div className="hero-stats" aria-label="Ringkasan">
          <div className="stat">
            <span className="stat-num">{members.length}</span>
            <span className="stat-label">Anggota</span>
          </div>
          <div className="stat">
            <span className="stat-num">{riwayat.length}</span>
            <span className="stat-label">Hasil skrining</span>
          </div>
        </div>
      </div>

      <div className="section-head">
        <div>
          <h2 className="section-title">Pilih skrining</h2>
          <p className="muted section-sub">Pantau kondisi kesehatan anggota keluarga Anda.</p>
        </div>
      </div>

      <div className="menu-grid">
        {MENU.map(([to, icon, judul, desk]) => (
          <Link key={to} to={to} className="card menu-item">
            <span className="icon-box"><Icon name={icon} /></span>
            <div className="menu-item-body">
              <h3>{judul}</h3>
              <p>{desk}</p>
            </div>
            <span className="menu-arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>

      <button className="link-btn mobile-only-logout" onClick={keluar}>Keluar dari akun</button>
    </section>
  );
}
