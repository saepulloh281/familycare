import { useState } from "react";
import useMembers from "../hooks/useMembers";
import { hitungUsia } from "../utils/screening";

const HUBUNGAN = ["Ayah", "Ibu", "Suami", "Istri", "Anak", "Kakek", "Nenek", "Lainnya"];
const KOSONG = { nama: "", hubungan: "Ayah", jenisKelamin: "L", tanggalLahir: "" };

export default function AnggotaKeluarga() {
  const { members, loading, error, tambah, hapus } = useMembers();
  const [buka, setBuka] = useState(false);
  const [form, setForm] = useState(KOSONG);
  const [saving, setSaving] = useState(false);

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await tambah({ ...form, nama: form.nama.trim() });
      setForm(KOSONG);
      setBuka(false);
    } finally {
      setSaving(false);
    }
  };

  const konfirmasiHapus = (m) => {
    if (window.confirm(`Hapus ${m.nama} dari daftar anggota keluarga?`)) hapus(m.id);
  };

  return (
    <section>
      <h1 className="page-title">Anggota keluarga</h1>
      <p className="subtitle">Orang-orang yang Anda pantau kesehatannya.</p>

      <button className="btn" onClick={() => setBuka(!buka)}>
        {buka ? "Batal" : "Tambah anggota"}
      </button>

      {buka && (
        <form className="card form-card" onSubmit={submit} style={{ marginTop: 14 }}>
          <label className="label" style={{ marginTop: 0 }}>Nama
            <input className="input" name="nama" required value={form.nama} onChange={ubah} />
          </label>
          <label className="label">Hubungan keluarga
            <select className="input" name="hubungan" value={form.hubungan} onChange={ubah}>
              {HUBUNGAN.map((h) => <option key={h}>{h}</option>)}
            </select>
          </label>
          <div className="row">
            <label className="label">Jenis kelamin
              <select className="input" name="jenisKelamin" value={form.jenisKelamin} onChange={ubah}>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </label>
            <label className="label">Tanggal lahir
              <input className="input" type="date" name="tanggalLahir" required
                     max={new Date().toISOString().split("T")[0]} value={form.tanggalLahir} onChange={ubah} />
            </label>
          </div>
          <button type="submit" className="btn" disabled={saving}>{saving ? "Menyimpan..." : "Simpan"}</button>
        </form>
      )}

      {error && <div className="alert">{error}</div>}
      {loading && <p className="muted">Memuat...</p>}
      {!loading && members.length === 0 && <p className="muted center">Belum ada anggota keluarga.</p>}

      {members.length > 0 && (
        <div className="list-card" style={{ marginTop: 16 }}>
          {members.map((m) => (
            <div key={m.id} className="list-row">
              <span className="avatar">{m.nama.charAt(0).toUpperCase()}</span>
              <div className="grow">
                <h3>{m.nama}</h3>
                <p>{m.hubungan} · {m.jenisKelamin === "L" ? "Laki-laki" : "Perempuan"} · {hitungUsia(m.tanggalLahir)} tahun</p>
              </div>
              <button className="link-danger" onClick={() => konfirmasiHapus(m)}>Hapus</button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}