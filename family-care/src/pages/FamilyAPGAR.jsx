import { useState } from "react";
import ScreeningLayout from "../components/ScreeningLayout";
import MemberChips from "../components/MemberChips";
import QuestionForm from "../components/QuestionForm";
import ResultCard from "../components/ResultCard";
import { APGAR_ITEMS, APGAR_OPSI, skriningAPGAR } from "../utils/screening";

export default function FamilyAPGAR() {
  const [anggota, setAnggota] = useState(null);
  const [jawaban, setJawaban] = useState({});
  const [hasil, setHasil] = useState(null);

  const terjawab = Object.keys(jawaban).length;
  const siap = terjawab === APGAR_ITEMS.length && anggota;

  const hitung = () => {
    const r = skriningAPGAR(jawaban);
    setHasil({ ...r, detail: `Skor APGAR ${r.total} dari 10`, uid: Date.now() });
  };

  return (
    <ScreeningLayout judul="Fungsi Keluarga" acuan="Family APGAR">
      <div className="screening-split screening-split-wide">
        <div className="screening-main-col">
          <div className="card" style={{ marginBottom: 14 }}>
            <MemberChips value={anggota?.id} onChange={setAnggota} />
          </div>

          <QuestionForm items={APGAR_ITEMS} opsi={APGAR_OPSI} jawaban={jawaban} setJawaban={setJawaban} />

          <div className="form-actions">
            <button className="btn" disabled={!siap} onClick={hitung}>Lihat hasil</button>
            {!siap && <p className="muted small">Pilih anggota dan jawab semua pertanyaan ({terjawab}/5)</p>}
          </div>
        </div>

        <div className="screening-result-col">
          {hasil ? (
            <ResultCard key={hasil.uid} modul="apgar" jenis="Family APGAR" anggota={anggota} hasil={hasil} />
          ) : (
            <div className="card result-placeholder">
              <p className="muted">Hasil akan tampil di sini setelah semua pertanyaan dijawab.</p>
            </div>
          )}
        </div>
      </div>
    </ScreeningLayout>
  );
}
