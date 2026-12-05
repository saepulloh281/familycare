// ===== 1. GULA DARAH (PERKENI 2021) =====
// Kriteria: GDP (puasa >= 8 jam), GD2PP (2 jam setelah TTGO 75 g), GDS (sewaktu)
export function skriningGulaDarah(jenis, nilai) {
  const n = Number(nilai);
  if (jenis === "GDP") {
    if (n < 100) return { kategori: "Normal", level: "ok" };
    if (n <= 125) return { kategori: "Prediabetes (GDP terganggu)", level: "warn" };
    return { kategori: "Diabetes Melitus (indikasi)", level: "danger" };
  }
  if (jenis === "GD2PP") {
    if (n < 140) return { kategori: "Normal", level: "ok" };
    if (n <= 199) return { kategori: "Prediabetes (TGT)", level: "warn" };
    return { kategori: "Diabetes Melitus (indikasi)", level: "danger" };
  }
  // GDS: >= 200 mg/dL dengan gejala klasik = indikasi DM
  if (n < 200) return { kategori: "Belum mengarah ke DM", level: "ok" };
  return { kategori: "Diabetes Melitus (indikasi)", level: "danger" };
}

// ===== 2. TEKANAN DARAH (PERHI 2019) =====
export function skriningTekananDarah(sistolik, diastolik) {
  const s = Number(sistolik);
  const d = Number(diastolik);

  if (s >= 180 || d >= 110) return { kategori: "Hipertensi Derajat 2 Berat (Grade 3)", level: "danger" };
  if (s >= 160 || d >= 100) return { kategori: "Hipertensi Derajat 2", level: "danger" };
  if (s >= 140 || d >= 90) {
    return { kategori: "Hipertensi Derajat 1", level: "danger" };
  }
  if (s >= 130 || d >= 85) return { kategori: "Normal Tinggi", level: "warn" };
  if (s >= 120 || d >= 80) return { kategori: "Normal", level: "ok" };
  return { kategori: "Optimal", level: "ok" };
}

// ===== 3. IMT (kategori Asia-Pasifik / Kemenkes) =====
export function hitungIMT(beratKg, tinggiCm) {
  const m = Number(tinggiCm) / 100;
  const imt = Number(beratKg) / (m * m);
  let kategori, level;
  if (imt < 18.5) { kategori = "Kurus (Underweight)"; level = "warn"; }
  else if (imt < 23) { kategori = "Normal"; level = "ok"; }
  else if (imt < 25) { kategori = "Berat Badan Lebih (Overweight)"; level = "warn"; }
  else if (imt < 30) { kategori = "Obesitas I"; level = "danger"; }
  else { kategori = "Obesitas II"; level = "danger"; }
  return { imt: imt.toFixed(1), kategori, level };
}

// ===== 4. DASS-21 =====
// Setiap item skor 0-3. Skor subskala dikali 2.
export const DASS_ITEMS = [
  { id: 1, teks: "Saya merasa sulit untuk beristirahat/tenang", s: "S" },
  { id: 2, teks: "Saya merasa mulut saya kering", s: "A" },
  { id: 3, teks: "Saya tidak dapat merasakan perasaan positif sama sekali", s: "D" },
  { id: 4, teks: "Saya mengalami kesulitan bernapas (napas cepat/sesak tanpa aktivitas fisik)", s: "A" },
  { id: 5, teks: "Saya merasa sulit untuk memulai melakukan sesuatu", s: "D" },
  { id: 6, teks: "Saya cenderung bereaksi berlebihan terhadap situasi", s: "S" },
  { id: 7, teks: "Saya merasa gemetar (misalnya pada tangan)", s: "A" },
  { id: 8, teks: "Saya merasa menggunakan banyak energi karena cemas", s: "S" },
  { id: 9, teks: "Saya khawatir dengan situasi yang membuat saya panik", s: "A" },
  { id: 10, teks: "Saya merasa tidak ada hal yang dapat diharapkan di masa depan", s: "D" },
  { id: 11, teks: "Saya merasa gelisah", s: "S" },
  { id: 12, teks: "Saya merasa sulit untuk rileks", s: "S" },
  { id: 13, teks: "Saya merasa sedih dan tertekan", s: "D" },
  { id: 14, teks: "Saya tidak sabar terhadap hal yang menghalangi saya", s: "S" },
  { id: 15, teks: "Saya merasa hampir panik", s: "A" },
  { id: 16, teks: "Saya tidak antusias terhadap hal apa pun", s: "D" },
  { id: 17, teks: "Saya merasa tidak berharga sebagai seseorang", s: "D" },
  { id: 18, teks: "Saya merasa mudah tersinggung", s: "S" },
  { id: 19, teks: "Saya merasakan detak jantung tanpa aktivitas fisik", s: "A" },
  { id: 20, teks: "Saya merasa takut tanpa alasan yang jelas", s: "A" },
  { id: 21, teks: "Saya merasa hidup tidak berarti", s: "D" },
];

export const DASS_OPSI = [
  { nilai: 0, label: "Tidak pernah" },
  { nilai: 1, label: "Kadang-kadang" },
  { nilai: 2, label: "Sering" },
  { nilai: 3, label: "Sangat sering" },
];

export function skriningDASS21(jawaban) {
  const hit = (kode) =>
    DASS_ITEMS.filter((i) => i.s === kode).reduce((t, i) => t + (jawaban[i.id] ?? 0), 0) * 2;

  const d = hit("D"), a = hit("A"), s = hit("S");

  const kat = {
    D: (x) => x <= 9 ? "Normal" : x <= 13 ? "Ringan" : x <= 20 ? "Sedang" : x <= 27 ? "Berat" : "Sangat Berat",
    A: (x) => x <= 7 ? "Normal" : x <= 9 ? "Ringan" : x <= 14 ? "Sedang" : x <= 19 ? "Berat" : "Sangat Berat",
    S: (x) => x <= 14 ? "Normal" : x <= 18 ? "Ringan" : x <= 25 ? "Sedang" : x <= 33 ? "Berat" : "Sangat Berat",
  };

  return {
    depresi: { skor: d, kategori: kat.D(d) },
    kecemasan: { skor: a, kategori: kat.A(a) },
    stres: { skor: s, kategori: kat.S(s) },
  };
}

// ===== 5. FAMILY APGAR =====
// 5 item, skor 0-2 (Tidak pernah=0, Kadang-kadang=1, Selalu=2). Total 0-10.
export const APGAR_ITEMS = [
  { id: 1, huruf: "A", teks: "Saya puas karena dapat kembali pada keluarga saya ketika ada sesuatu yang menyusahkan saya (Adaptation)" },
  { id: 2, huruf: "P", teks: "Saya puas dengan cara keluarga saya membicarakan sesuatu dan berbagi masalah dengan saya (Partnership)" },
  { id: 3, huruf: "G", teks: "Saya puas karena keluarga saya menerima dan mendukung keinginan saya untuk melakukan aktivitas/arah baru (Growth)" },
  { id: 4, huruf: "A", teks: "Saya puas dengan cara keluarga saya mengekspresikan kasih sayang dan merespons emosi saya (Affection)" },
  { id: 5, huruf: "R", teks: "Saya puas dengan cara keluarga saya dan saya berbagi waktu bersama (Resolve)" },
];

export const APGAR_OPSI = [
  { nilai: 0, label: "Hampir tidak pernah" },
  { nilai: 1, label: "Kadang-kadang" },
  { nilai: 2, label: "Hampir selalu" },
];

export function skriningAPGAR(jawaban) {
  const total = APGAR_ITEMS.reduce((t, i) => t + (jawaban[i.id] ?? 0), 0);
  if (total >= 8) return { total, kategori: "Fungsi keluarga baik", level: "ok" };
  if (total >= 4) return { total, kategori: "Disfungsi keluarga sedang", level: "warn" };
  return { total, kategori: "Disfungsi keluarga berat", level: "danger" };
}

// ===== 0. USIA =====
export function hitungUsia(tanggalLahir) {
  if (!tanggalLahir) return 0;
  const lahir = new Date(tanggalLahir);
  if (Number.isNaN(lahir.getTime())) return 0;

  const sekarang = new Date();
  let usia = sekarang.getFullYear() - lahir.getFullYear();
  const belumUlangTahun =
    sekarang.getMonth() < lahir.getMonth() ||
    (sekarang.getMonth() === lahir.getMonth() && sekarang.getDate() < lahir.getDate());
  if (belumUlangTahun) usia -= 1;

  return usia;
}
