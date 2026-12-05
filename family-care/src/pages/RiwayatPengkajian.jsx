import { useState } from "react";
import useMembers from "../hooks/useMembers";
import useRiwayat from "../hooks/useRiwayat";

const JENIS = ["Gula Darah", "Tekanan Darah", "IMT", "DASS-21", "Family APGAR"];
const tanggal = (iso) => {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
};

export default function RiwayatPengkajian() {
  const { members } = useMembers();
  const { riwayat, loading } = useRiwayat();
  const [anggota, setAnggota] = useState("");
  const [jenis, setJenis] = useState("");

  const tampil = riwayat.filter(
    (r) => (!anggota || r.anggotaId === anggota) && (!jenis || r.jenis === jenis)
  );

  return (
    <section className="page-history content-medium">
      <div className="page-section-header">
        <div>
          <h1 className="page-title">Riwayat hasil</h1>
          <p className="subtitle">Lihat perkembangan kesehatan keluarga.</p>
        </div>
        <p className="muted small">{tampil.length} hasil</p>
      </div>

      <div className="history-layout">
        <aside className="card history-filters">
          <h2 className="card-title">Filter</h2>
          <label className="label">Anggota
            <select className="input" value={anggota} onChange={(e) => setAnggota(e.target.value)}>
              <option value="">Semua anggota</option>
              {members.map((m) => <option key={m.id} value={m.id}>{m.nama}</option>)}
            </select>
          </label>
          <label className="label">Jenis skrining
            <select className="input" value={jenis} onChange={(e) => setJenis(e.target.value)}>
              <option value="">Semua skrining</option>
              {JENIS.map((j) => <option key={j}>{j}</option>)}
            </select>
          </label>
        </aside>

        <div className="history-list-col">
          {loading && <p className="muted">Memuat...</p>}
          {!loading && tampil.length === 0 ? (
            <div className="card empty-state">
              <p className="muted center">Belum ada hasil tersimpan.</p>
            </div>
          ) : (
            <div className="list-card">
              {tampil.map((r) => (
                <div key={r.id} className="history-row">
                  <div className="history-row-top">
                    <span className={`badge ${r.level}`}>{r.kategori}</span>
                    <span className="small muted">{tanggal(r.tanggal)}</span>
                  </div>
                  <h3>{r.jenis} · {r.anggotaNama}</h3>
                  <p>{r.ringkasan}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
