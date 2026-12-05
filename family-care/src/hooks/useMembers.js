import { useCallback, useEffect, useState } from "react";
import { memberApi } from "../services/api";
import { useAuth } from "./AuthContext";

export default function useMembers() {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const muat = useCallback(async () => {
    if (!user?.id) {
      setMembers([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      setMembers(await memberApi.list(user.id));
      setError("");
    } catch (e) {
      setError(e.message || "Gagal memuat anggota");
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => { muat(); }, [muat]);

  const tambah = async (data) => { await memberApi.create(user.id, data); await muat(); };
  const hapus = async (id) => { await memberApi.remove(user.id, id); await muat(); };

  return { members, loading, error, tambah, hapus, muat };
}
