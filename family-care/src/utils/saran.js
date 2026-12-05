const SARAN = {
  gula: {
    ok: "Pertahankan pola makan seimbang dan aktivitas fisik teratur.",
    warn: "Kurangi gula dan karbohidrat sederhana, tingkatkan aktivitas fisik, dan periksa ulang berkala.",
    danger: "Hasil mengarah ke diabetes. Segera konsultasikan ke dokter atau fasilitas kesehatan.",
  },
  tekanan: {
    ok: "Pertahankan gaya hidup sehat dan cek tekanan darah secara rutin.",
    warn: "Mulai kurangi garam dan pantau tekanan darah secara berkala.",
    danger: "Konsultasikan ke dokter atau fasilitas kesehatan untuk pemeriksaan lanjutan.",
  },
  imt: {
    ok: "Pertahankan berat badan dengan pola makan seimbang dan olahraga rutin.",
    warn: "Atur pola makan dan aktivitas fisik, lalu pantau berat badan secara berkala.",
    danger: "Konsultasikan ke tenaga kesehatan atau ahli gizi untuk program pengaturan berat badan.",
  },
  dass: {
    ok: "Pertahankan kebiasaan sehat, tidur cukup, dan tetap terhubung dengan keluarga.",
    warn: "Luangkan waktu istirahat dan ceritakan perasaan Anda kepada orang terdekat.",
    danger: "Pertimbangkan berbicara dengan tenaga kesehatan atau psikolog.",
  },
  apgar: {
    ok: "Pertahankan komunikasi dan kebersamaan dalam keluarga.",
    warn: "Tingkatkan komunikasi dan waktu berkualitas bersama keluarga.",
    danger: "Pertimbangkan konseling keluarga atau konsultasi ke tenaga kesehatan.",
  },
};

export const getSaran = (modul, level) => SARAN[modul][level];