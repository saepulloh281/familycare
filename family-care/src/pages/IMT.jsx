import { useState } from "react";
import ScreeningLayout from "../components/ScreeningLayout";
import MemberChips from "../components/MemberChips";
import ResultCard from "../components/ResultCard";
import { hitungIMT } from "../utils/screening";

export default function IMT() {
  const [anggota, setAnggota] = useState(null);
  const [berat, setBerat] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [hasil, setHasil] = useState(null);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!anggota) return setError("Pilih anggota keluarga terlebih dahulu.");
    setError("");
    const h = hitungIMT(berat, tinggi);
    setHasil({ ...h, detail: `IMT ${h.imt} kg/m²`, uid: Date.now() });
  };

  return (
    <ScreeningLayout judul="Indeks Massa Tubuh" acuan="Berat dan tinggi badan">
      <div className="screening-split">
        <form className="card form-card" onSubmit={submit}>
          <MemberChips value={anggota?.id} onChange={setAnggota} />
          <div className="row">
            <label className="label">Berat (kg)
              <input className="input" type="number" step="0.1" min="10" max="300" required value={berat}
                     onChange={(e) => setBerat(e.target.value)} placeholder="65" />
            </label>
            <label className="label">Tinggi (cm)
              <input className="input" type="number" step="0.1" min="50" max="250" required value={tinggi}
                     onChange={(e) => setTinggi(e.target.value)} placeholder="170" />
            </label>
          </div>
          {error && <div className="alert">{error}</div>}
          <button type="submit" className="btn">Lihat hasil</button>
        </form>

        <div className="screening-result-col">
          {hasil ? (
            <ResultCard key={hasil.uid} modul="imt" jenis="IMT" anggota={anggota} hasil={hasil} />
          ) : (
            <div className="card result-placeholder">
              <p className="muted">Hasil skrining akan tampil di sini setelah Anda mengisi data.</p>
            </div>
          )}
        </div>
      </div>
    </ScreeningLayout>
  );
}
