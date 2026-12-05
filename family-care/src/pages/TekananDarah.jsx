import { useState } from "react";
import ScreeningLayout from "../components/ScreeningLayout";
import MemberChips from "../components/MemberChips";
import ResultCard from "../components/ResultCard";
import { skriningTekananDarah } from "../utils/screening";

export default function TekananDarah() {
  const [anggota, setAnggota] = useState(null);
  const [sis, setSis] = useState("");
  const [dia, setDia] = useState("");
  const [hasil, setHasil] = useState(null);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!anggota) return setError("Pilih anggota keluarga terlebih dahulu.");
    setError("");
    setHasil({ ...skriningTekananDarah(sis, dia), detail: `Tekanan darah ${sis}/${dia} mmHg`, uid: Date.now() });
  };

  return (
    <ScreeningLayout judul="Tekanan Darah" acuan="Acuan PERHI 2019">
      <div className="screening-split">
        <form className="card form-card" onSubmit={submit}>
          <MemberChips value={anggota?.id} onChange={setAnggota} />
          <div className="row">
            <label className="label">Sistolik (atas)
              <input className="input" type="number" min="50" max="300" required value={sis}
                     onChange={(e) => setSis(e.target.value)} placeholder="120" />
            </label>
            <label className="label">Diastolik (bawah)
              <input className="input" type="number" min="30" max="200" required value={dia}
                     onChange={(e) => setDia(e.target.value)} placeholder="80" />
            </label>
          </div>
          {error && <div className="alert">{error}</div>}
          <button type="submit" className="btn">Lihat hasil</button>
        </form>

        <div className="screening-result-col">
          {hasil ? (
            <ResultCard key={hasil.uid} modul="tekanan" jenis="Tekanan Darah" anggota={anggota} hasil={hasil} />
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
