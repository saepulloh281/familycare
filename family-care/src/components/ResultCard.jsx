import { useState } from "react";
import useRiwayat from "../hooks/useRiwayat";
import { getSaran } from "../utils/saran";

const LABEL = { ok: "Aman", warn: "Perlu waspada", danger: "Perlu pemeriksaan lanjut" };

export default function ResultCard({ modul, jenis, anggota, hasil, children }) {
  const { simpan } = useRiwayat();
  const [saved, setSaved] = useState(false);
  const saran = [hasil.peringatan, getSaran(modul, hasil.level)].filter(Boolean).join(" ");

  const simpanHasil = () => {
    simpan({
      jenis,
      anggotaId: anggota.id,
      anggotaNama: anggota.nama,
      kategori: hasil.kategori,
      level: hasil.level,
      ringkasan: hasil.detail,
    });
    setSaved(true);
  };

  return (
    <div className={`result ${hasil.level}`}>
      <span className={`badge ${hasil.level}`}>{LABEL[hasil.level]}</span>
      <h2 className="result-title">{hasil.kategori}</h2>
      {hasil.detail && <p className="result-detail">{hasil.detail}</p>}
      {children}
      <p>{saran}</p>
      <p className="muted small">Ini skrining awal, bukan diagnosis.</p>
      <button className="btn" onClick={simpanHasil} disabled={saved}>
        {saved ? "Tersimpan ✓" : "Simpan ke riwayat"}
      </button>
    </div>
  );
}