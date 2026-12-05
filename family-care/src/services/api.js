import { isFirebaseConfigured, auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

const SESSION_KEY = "fc_session";

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}
export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// ---------- MOCK HELPERS ----------
const read = (key, def) => {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(def));
  } catch {
    return def;
  }
};
const write = (key, val) => localStorage.setItem(key, JSON.stringify(val));
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));

// ---------- AUTH ----------
export const authApi = {
  async register({ nama, email, password }) {
    if (isFirebaseConfigured) {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: nama });
      return { id: cred.user.uid, nama, email };
    }
    await delay();
    const users = read("fc_users", []);
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error("Email sudah terdaftar");
    }
    const user = { id: uid(), nama: nama.trim(), email: email.trim().toLowerCase(), password };
    write("fc_users", [...users, user]);
    return { id: user.id, nama: user.nama, email: user.email };
  },

  async login({ email, password }) {
    if (isFirebaseConfigured) {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const session = {
        id: cred.user.uid,
        nama: cred.user.displayName || email.split("@")[0],
        email: cred.user.email,
      };
      setSession(session);
      return session;
    }
    await delay();
    const user = read("fc_users", []).find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!user) throw new Error("Email atau kata sandi salah");
    const session = { id: user.id, nama: user.nama, email: user.email };
    setSession(session);
    return session;
  },

  async logout() {
    if (isFirebaseConfigured) await signOut(auth);
    clearSession();
  },

  getSession,
};

// ---------- MEMBERS ----------
const membersCol = (userId) => collection(db, "users", userId, "members");

export const memberApi = {
  async list(userId) {
    if (!userId) return [];
    if (isFirebaseConfigured) {
      const snap = await getDocs(query(membersCol(userId), orderBy("nama")));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }
    await delay(120);
    return read(`fc_members_${userId}`, []);
  },

  async create(userId, data) {
    if (isFirebaseConfigured) {
      const ref = await addDoc(membersCol(userId), { ...data, createdAt: serverTimestamp() });
      return { id: ref.id, ...data };
    }
    await delay();
    const key = `fc_members_${userId}`;
    const item = { id: uid(), ...data };
    write(key, [...read(key, []), item]);
    return item;
  },

  async update(userId, id, data) {
    if (isFirebaseConfigured) {
      await updateDoc(doc(db, "users", userId, "members", id), data);
      return { id, ...data };
    }
    await delay();
    const key = `fc_members_${userId}`;
    const list = read(key, []).map((m) => (m.id === id ? { ...m, ...data } : m));
    write(key, list);
    return list.find((m) => m.id === id);
  },

  async remove(userId, id) {
    if (isFirebaseConfigured) {
      await deleteDoc(doc(db, "users", userId, "members", id));
      return;
    }
    await delay();
    const key = `fc_members_${userId}`;
    write(key, read(key, []).filter((m) => m.id !== id));
  },
};

// ---------- RIWAYAT ----------
const riwayatCol = (userId) => collection(db, "users", userId, "riwayat");

export const riwayatApi = {
  async list(userId) {
    if (!userId) return [];
    if (isFirebaseConfigured) {
      const snap = await getDocs(query(riwayatCol(userId), orderBy("tanggal", "desc")));
      return snap.docs.map((d) => {
        const data = d.data();
        const tanggal = data.tanggal?.toDate ? data.tanggal.toDate().toISOString() : data.tanggal;
        return { id: d.id, ...data, tanggal };
      });
    }
    await delay(100);
    return read(`fc_riwayat_${userId}`, []);
  },

  async create(userId, item) {
    if (isFirebaseConfigured) {
      const payload = { ...item, tanggal: serverTimestamp() };
      const ref = await addDoc(riwayatCol(userId), payload);
      return { id: ref.id, ...item, tanggal: new Date().toISOString() };
    }
    await delay(100);
    const key = `fc_riwayat_${userId}`;
    const baru = { id: uid(), tanggal: new Date().toISOString(), ...item };
    const daftar = [baru, ...read(key, [])];
    write(key, daftar);
    return baru;
  },

  async remove(userId, id) {
    if (isFirebaseConfigured) {
      await deleteDoc(doc(db, "users", userId, "riwayat", id));
      return;
    }
    const key = `fc_riwayat_${userId}`;
    write(key, read(key, []).filter((r) => r.id !== id));
  },
};
