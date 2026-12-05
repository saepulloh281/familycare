import { useCallback, useEffect, useState } from "react";
import { riwayatApi } from "../services/api";
import { useAuth } from "./AuthContext";

export default function useRiwayat() {
  const { user } = useAuth();
  const [riwayat, setRiwayat] = useState([]);
  const [loading, setLoading] = useState(true);

  const muat = useCallback(async () => {
    if (!user?.id) {
      setRiwayat([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      setRiwayat(await riwayatApi.list(user.id));
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => { muat(); }, [muat]);

  const simpan = useCallback(async (item) => {
    if (!user?.id) return;
    await riwayatApi.create(user.id, item);
    await muat();
  }, [user?.id, muat]);

  const hapus = useCallback(async (id) => {
    if (!user?.id) return;
    await riwayatApi.remove(user.id, id);
    await muat();
  }, [user?.id, muat]);

  return { riwayat, loading, simpan, hapus, muat };
}
