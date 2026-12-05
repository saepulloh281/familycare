import { useState } from "react";
import ScreeningLayout from "../components/ScreeningLayout";
import MemberChips from "../components/MemberChips";
import ResultCard from "../components/ResultCard";
import { skriningGulaDarah } from "../utils/screening";

const NAMA = { GDP: "Gula darah puasa", GD2PP: "Gula darah 2 jam setelah makan (TTGO)", GDS: "Gula darah sewaktu" };

export default function GulaDarah() {
  const [anggota, setAnggota] = useState(null);
  const [jenis, setJenis] = useState("GDP");
  const [nilai, setNilai] = useState("");
  const [hasil, setHasil] = useState(null);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!anggota) return setError("Pilih anggota keluarga terlebih dahulu.");
    setError("");
    setHasil({ ...skriningGulaDarah(jenis, nilai), detail: `${NAMA[jenis]}: ${nilai} mg/dL`, uid: Date.now() });
  };

  return (
    <ScreeningLayout judul="Gula Darah" acuan="Acuan PERKENI 2021">
      <div className="screening-split">
        <form className="card form-card" onSubmit={submit}>
          <MemberChips value={anggota?.id} onChange={setAnggota} />
          <label className="label">Jenis pemeriksaan
            <select className="input" value={jenis} onChange={(e) => setJenis(e.target.value)}>
              {Object.entries(NAMA).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className="label">Nilai (mg/dL)
            <input className="input" type="number" min="20" max="800" required value={nilai}
                   onChange={(e) => setNilai(e.target.value)} placeholder="Contoh: 110" />
          </label>
          {error && <div className="alert">{error}</div>}
          <button type="submit" className="btn">Lihat hasil</button>
        </form>

        <div className="screening-result-col">
          {hasil ? (
            <ResultCard key={hasil.uid} modul="gula" jenis="Gula Darah" anggota={anggota} hasil={hasil} />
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
