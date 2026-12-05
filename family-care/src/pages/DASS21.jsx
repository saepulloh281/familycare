import { useState } from "react";
import ScreeningLayout from "../components/ScreeningLayout";
import MemberChips from "../components/MemberChips";
import QuestionForm from "../components/QuestionForm";
import ResultCard from "../components/ResultCard";
import { DASS_ITEMS, DASS_OPSI, skriningDASS21 } from "../utils/screening";

const URUTAN = ["Normal", "Ringan", "Sedang", "Berat", "Sangat Berat"];

export default function DASS21() {
  const [anggota, setAnggota] = useState(null);
  const [jawaban, setJawaban] = useState({});
  const [hasil, setHasil] = useState(null);
  const [detailSub, setDetailSub] = useState(null);

  const terjawab = Object.keys(jawaban).length;
  const siap = terjawab === DASS_ITEMS.length && anggota;

  const hitung = () => {
    const r = skriningDASS21(jawaban);
    const maks = Math.max(...[r.depresi, r.kecemasan, r.stres].map((x) => URUTAN.indexOf(x.kategori)));
    setDetailSub(r);
    setHasil({
      kategori: maks === 0 ? "Normal" : `Gejala ${URUTAN[maks].toLowerCase()}`,
      level: maks >= 3 ? "danger" : maks >= 1 ? "warn" : "ok",
      detail: `Depresi ${r.depresi.skor} Â· Cemas ${r.kecemasan.skor} Â· Stres ${r.stres.skor}`,
      uid: Date.now(),
    });
  };

  return (
    <ScreeningLayout judul="Kesehatan Psikologis" acuan="DASS-21: depresi, cemas, stres">
      <div className="card" style={{ marginBottom: 12 }}>
        <MemberChips value={anggota?.id} onChange={setAnggota} />
      </div>
      <p className="muted">Pilih seberapa sesuai pernyataan berikut dengan kondisi selama <b>1 minggu terakhir</b>.</p>

      <QuestionForm items={DASS_ITEMS} opsi={DASS_OPSI} jawaban={jawaban} setJawaban={setJawaban} />

      <button className="btn" disabled={!siap} onClick={hitung}>Lihat hasil</button>
      {!siap && <p className="muted small center">Pilih anggota dan jawab semua pertanyaan ({terjawab}/21)</p>}

      {hasil && (
        <ResultCard key={hasil.uid} modul="dass" jenis="DASS-21" anggota={anggota} hasil={hasil}>
          <ul>
            <li>Depresi: {detailSub.depresi.kategori}</li>
            <li>Kecemasan: {detailSub.kecemasan.kategori}</li>
            <li>Stres: {detailSub.stres.kategori}</li>
          </ul>
        </ResultCard>
      )}
    </ScreeningLayout>
  );
}
