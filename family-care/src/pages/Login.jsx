import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";
import Icon from "../components/Icon";

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const dari = useLocation().state?.from?.pathname || "/";

  const [mode, setMode] = useState("masuk");
  const [form, setForm] = useState({ nama: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const daftar = mode === "daftar";

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const ganti = (m) => { setMode(m); setError(""); };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (daftar) await register({ nama: form.nama, email: form.email, password: form.password });
      await login({ email: form.email, password: form.password });
      navigate(dari, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app auth">
      <div className="brand">
        <span className="logo"><Icon name="heart" size={22} /></span>
        <span className="brand-name">Family Care</span>
      </div>

      <h1 className="page-title">{daftar ? "Buat akun baru" : "Selamat datang kembali"}</h1>
      <p className="subtitle">Pantau kesehatan seluruh keluarga dalam satu tempat.</p>

      <div className="tabs">
        <button type="button" className={`tab ${!daftar ? "active" : ""}`} onClick={() => ganti("masuk")}>Masuk</button>
        <button type="button" className={`tab ${daftar ? "active" : ""}`} onClick={() => ganti("daftar")}>Daftar</button>
      </div>

      <form onSubmit={submit}>
        {error && <div className="alert">{error}</div>}

        {daftar && (
          <label className="label">Nama lengkap
            <input className="input" name="nama" required value={form.nama} onChange={ubah} />
          </label>
        )}
        <label className="label">Email
          <input className="input" type="email" name="email" required value={form.email} onChange={ubah} />
        </label>
        <label className="label">{daftar ? "Kata sandi (min. 6 karakter)" : "Kata sandi"}
          <input className="input" type="password" name="password" required minLength={6}
                 value={form.password} onChange={ubah} />
        </label>

        <button type="submit" className="btn" style={{ marginTop: 20 }} disabled={loading}>
          {loading ? "Memproses..." : daftar ? "Buat akun" : "Masuk"}
        </button>
      </form>

      <p className="center muted">
        {daftar ? "Sudah punya akun? Pilih Masuk di atas." : "Belum punya akun? Pilih Daftar di atas."}
      </p>
    </div>
  );
}