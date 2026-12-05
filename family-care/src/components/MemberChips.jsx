import { Link } from "react-router-dom";
import useMembers from "../hooks/useMembers";

// value = id anggota terpilih; onChange menerima objek anggota
export default function MemberChips({ value, onChange }) {
  const { members, loading } = useMembers();

  return (
    <div>
      <span className="label" style={{ marginTop: 0 }}>Skrining untuk siapa?</span>
      {loading ? (
        <p className="muted small">Memuat...</p>
      ) : members.length === 0 ? (
        <p className="muted">Belum ada anggota. <Link to="/keluarga">Tambah anggota</Link> dulu.</p>
      ) : (
        <div className="chips">
          {members.map((m) => (
            <button type="button" key={m.id}
                    className={`chip ${value === m.id ? "active" : ""}`}
                    onClick={() => onChange(m)}>
              {m.nama}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}