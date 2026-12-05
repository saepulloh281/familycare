import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./hooks/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Home from "./pages/Home";
import AnggotaKeluarga from "./pages/AnggotaKeluarga";
import RiwayatPengkajian from "./pages/RiwayatPengkajian";
import GulaDarah from "./pages/GulaDarah";
import TekananDarah from "./pages/TekananDarah";
import IMT from "./pages/IMT";
import DASS21 from "./pages/DASS21";
import FamilyAPGAR from "./pages/FamilyAPGAR";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/daftar" element={<Navigate to="/login" replace />} />

          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/" element={<Home />} />
            <Route path="/keluarga" element={<AnggotaKeluarga />} />
            <Route path="/riwayat" element={<RiwayatPengkajian />} />
            <Route path="/gula-darah" element={<GulaDarah />} />
            <Route path="/tekanan-darah" element={<TekananDarah />} />
            <Route path="/imt" element={<IMT />} />
            <Route path="/dass21" element={<DASS21 />} />
            <Route path="/apgar" element={<FamilyAPGAR />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}