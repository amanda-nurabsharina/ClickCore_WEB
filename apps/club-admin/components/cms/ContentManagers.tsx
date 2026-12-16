"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@clickcore/api-client";
import { Award, Building2, Edit2, GraduationCap, Menu as MenuIcon, MessageSquareQuote, Plus, Trash2, X } from "lucide-react";
import {
  cmsCard,
  cmsDangerBtn,
  cmsHeaderCard,
  cmsIconBadge,
  cmsInput,
  cmsLabel,
  cmsPrimaryBtn,
  cmsSecondaryBtn,
} from "./cmsStyles";

type NotifyFn = (msg: string, isErr?: boolean) => void;

export function ProgramManager({ onNotify }: { onNotify: NotifyFn }) {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({
    category: "Anak & Balita",
    title: "",
    age_badge: "",
    price: "",
    description: "",
    sort_order: 1,
    is_active: true,
  });

  async function load() {
    const r = await apiFetch<any[]>("/api/v1/club/programs");
    if (r.success && Array.isArray(r.data)) setItems(r.data);
  }
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const r = await apiFetch("/api/v1/club/programs", { method: "POST", body: JSON.stringify(form) });
    if (r.success) {
      onNotify(form.id ? "Program diperbarui!" : "Program ditambahkan!");
      setForm({ category: "Anak & Balita", title: "", age_badge: "", price: "", description: "", sort_order: items.length + 1, is_active: true });
      load();
    } else onNotify(r.message || "Gagal menyimpan program.", true);
  }

  async function del(id: number) {
    const r = await apiFetch(`/api/v1/club/programs/${id}`, { method: "DELETE" });
    if (r.success) { onNotify("Program dihapus."); load(); }
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={cmsHeaderCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={cmsIconBadge}><GraduationCap size={22} /></div>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Program Pelatihan Renang</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Kelola kelas belajar renang, usia target, tarif, dan deskripsi program di website klub.</p>
          </div>
        </div>
      </div>

      <form onSubmit={save} style={{ ...cmsCard, display: "grid", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <strong style={{ fontSize: 14 }}>{form.id ? "Edit Program" : "Tambah Program Baru"}</strong>
          {form.id && <button type="button" onClick={() => setForm({ category: "Anak & Balita", title: "", age_badge: "", price: "", description: "", sort_order: 1, is_active: true })} style={cmsSecondaryBtn}><X size={14} /> Batal</button>}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          <div><label style={cmsLabel}>Kategori</label><input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Nama Program</label><input required placeholder="Contoh: Kelas Prestasi KU" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Rentang Usia</label><input placeholder="6 - 14 Tahun" value={form.age_badge || ""} onChange={(e) => setForm({ ...form, age_badge: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Biaya / Tarif</label><input placeholder="Rp 450.000 / bulan" value={form.price || ""} onChange={(e) => setForm({ ...form, price: e.target.value })} style={cmsInput} /></div>
        </div>
        <div><label style={cmsLabel}>Deskripsi Program</label><textarea rows={2} value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} style={cmsInput} /></div>
        <div><button type="submit" style={cmsPrimaryBtn}><Plus size={15} /><span>{form.id ? "Simpan Program" : "Tambah Program"}</span></button></div>
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {items.map((it) => (
          <div key={it.id} style={{ ...cmsCard, padding: 16, display: "grid", gap: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>{it.category} {it.age_badge ? `· ${it.age_badge}` : ""}</div>
            <strong style={{ fontSize: 15 }}>{it.title}</strong>
            <div style={{ fontSize: 13, color: "#475569" }}>{it.description}</div>
            {it.price && <div style={{ fontWeight: 800, color: "#0284c7", fontSize: 13.5 }}>{it.price}</div>}
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <button type="button" onClick={() => setForm(it)} style={cmsSecondaryBtn}><Edit2 size={13} /> Edit</button>
              <button type="button" onClick={() => del(it.id)} style={cmsDangerBtn}><Trash2 size={13} /> Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FacilityManager({ onNotify }: { onNotify: NotifyFn }) {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ title: "", tag_text: "", specs_text: "", description: "", sort_order: 1, is_active: true });

  async function load() {
    const r = await apiFetch<any[]>("/api/v1/club/facilities");
    if (r.success && Array.isArray(r.data)) setItems(r.data);
  }
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const r = await apiFetch("/api/v1/club/facilities", { method: "POST", body: JSON.stringify(form) });
    if (r.success) {
      onNotify(form.id ? "Fasilitas diperbarui!" : "Fasilitas ditambahkan!");
      setForm({ title: "", tag_text: "", specs_text: "", description: "", sort_order: items.length + 1, is_active: true });
      load();
    } else onNotify(r.message || "Gagal menyimpan fasilitas.", true);
  }

  async function del(id: number) {
    const r = await apiFetch(`/api/v1/club/facilities/${id}`, { method: "DELETE" });
    if (r.success) { onNotify("Fasilitas dihapus."); load(); }
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={cmsHeaderCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={cmsIconBadge}><Building2 size={22} /></div>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Fasilitas Klub</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Tampilkan keunggulan kolam renang, start block, ruang ganti, dan perlengkapan klub.</p>
          </div>
        </div>
      </div>

      <form onSubmit={save} style={{ ...cmsCard, display: "grid", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          <div><label style={cmsLabel}>Nama Fasilitas</label><input required placeholder="Kolam Standar 50M" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Tag</label><input placeholder="Olympic Size" value={form.tag_text || ""} onChange={(e) => setForm({ ...form, tag_text: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Spesifikasi</label><input placeholder="8 Lintasan · Kedalaman 2M" value={form.specs_text || ""} onChange={(e) => setForm({ ...form, specs_text: e.target.value })} style={cmsInput} /></div>
        </div>
        <div><label style={cmsLabel}>Deskripsi</label><textarea rows={2} value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} style={cmsInput} /></div>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" style={cmsPrimaryBtn}><Plus size={15} /><span>{form.id ? "Simpan Fasilitas" : "Tambah Fasilitas"}</span></button>
          {form.id && <button type="button" onClick={() => setForm({ title: "", tag_text: "", specs_text: "", description: "", sort_order: 1, is_active: true })} style={cmsSecondaryBtn}>Batal</button>}
        </div>
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {items.map((it) => (
          <div key={it.id} style={{ ...cmsCard, padding: 16, display: "grid", gap: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>{it.tag_text || "FASILITAS"}</div>
            <strong style={{ fontSize: 15 }}>{it.title}</strong>
            {it.specs_text && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#334155" }}>{it.specs_text}</div>}
            <div style={{ fontSize: 13, color: "#64748b" }}>{it.description}</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" onClick={() => setForm(it)} style={cmsSecondaryBtn}><Edit2 size={13} /> Edit</button>
              <button type="button" onClick={() => del(it.id)} style={cmsDangerBtn}><Trash2 size={13} /> Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AchievementManager({ onNotify }: { onNotify: NotifyFn }) {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ title: "", year: "2026", medal_type: "gold", event_name: "", winner_name: "", sort_order: 1, is_active: true });

  async function load() {
    const r = await apiFetch<any[]>("/api/v1/club/achievements");
    if (r.success && Array.isArray(r.data)) setItems(r.data);
  }
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const r = await apiFetch("/api/v1/club/achievements", { method: "POST", body: JSON.stringify(form) });
    if (r.success) {
      onNotify(form.id ? "Prestasi diperbarui!" : "Prestasi ditambahkan!");
      setForm({ title: "", year: "2026", medal_type: "gold", event_name: "", winner_name: "", sort_order: items.length + 1, is_active: true });
      load();
    } else onNotify(r.message || "Gagal menyimpan prestasi.", true);
  }

  async function del(id: number) {
    const r = await apiFetch(`/api/v1/club/achievements/${id}`, { method: "DELETE" });
    if (r.success) { onNotify("Prestasi dihapus."); load(); }
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={cmsHeaderCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={cmsIconBadge}><Award size={22} /></div>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Prestasi &amp; Penghargaan</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Catat medali kejuaraan dan rekor prestasi atlet klub.</p>
          </div>
        </div>
      </div>

      <form onSubmit={save} style={{ ...cmsCard, display: "grid", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
          <div><label style={cmsLabel}>Judul Prestasi</label><input required placeholder="Juara 1 50M Gaya Bebas" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Tahun</label><input required value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} style={cmsInput} /></div>
          <div>
            <label style={cmsLabel}>Medali</label>
            <select value={form.medal_type} onChange={(e) => setForm({ ...form, medal_type: e.target.value })} style={cmsInput}>
              <option value="gold">Emas (Gold)</option>
              <option value="silver">Perak (Silver)</option>
              <option value="bronze">Perunggu (Bronze)</option>
            </select>
          </div>
          <div><label style={cmsLabel}>Nama Kejuaraan</label><input placeholder="KRAPDA / Kejurnas" value={form.event_name || ""} onChange={(e) => setForm({ ...form, event_name: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Nama Atlet / Tim</label><input placeholder="Nama Perenang" value={form.winner_name || ""} onChange={(e) => setForm({ ...form, winner_name: e.target.value })} style={cmsInput} /></div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" style={cmsPrimaryBtn}><Plus size={15} /><span>{form.id ? "Simpan Prestasi" : "Tambah Prestasi"}</span></button>
          {form.id && <button type="button" onClick={() => setForm({ title: "", year: "2026", medal_type: "gold", event_name: "", winner_name: "", sort_order: 1, is_active: true })} style={cmsSecondaryBtn}>Batal</button>}
        </div>
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
        {items.map((it) => (
          <div key={it.id} style={{ ...cmsCard, padding: 16, display: "grid", gap: 6 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#0284c7" }}>{it.year} · {(it.medal_type || "").toUpperCase()}</div>
            <strong style={{ fontSize: 15 }}>{it.title}</strong>
            <div style={{ fontSize: 12.5, color: "#475569" }}>{it.winner_name || it.event_name}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <button type="button" onClick={() => setForm(it)} style={cmsSecondaryBtn}><Edit2 size={13} /> Edit</button>
              <button type="button" onClick={() => del(it.id)} style={cmsDangerBtn}><Trash2 size={13} /> Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TestimonialManager({ onNotify }: { onNotify: NotifyFn }) {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ name: "", role_title: "", content: "", rating: 5, sort_order: 1, is_active: true });

  async function load() {
    const r = await apiFetch<any[]>("/api/v1/club/testimonials");
    if (r.success && Array.isArray(r.data)) setItems(r.data);
  }
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const r = await apiFetch("/api/v1/club/testimonials", { method: "POST", body: JSON.stringify(form) });
    if (r.success) {
      onNotify(form.id ? "Testimoni diperbarui!" : "Testimoni ditambahkan!");
      setForm({ name: "", role_title: "", content: "", rating: 5, sort_order: items.length + 1, is_active: true });
      load();
    } else onNotify(r.message || "Gagal menyimpan testimoni.", true);
  }

  async function del(id: number) {
    const r = await apiFetch(`/api/v1/club/testimonials/${id}`, { method: "DELETE" });
    if (r.success) { onNotify("Testimoni dihapus."); load(); }
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={cmsHeaderCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={cmsIconBadge}><MessageSquareQuote size={22} /></div>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Testimoni Orang Tua &amp; Atlet</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Kelola ulasan orang tua murid atau atlet yang tampil di landing page klub.</p>
          </div>
        </div>
      </div>

      <form onSubmit={save} style={{ ...cmsCard, display: "grid", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          <div><label style={cmsLabel}>Nama Pemberi Testimoni</label><input required placeholder="Ibu Rina" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Status / Peran</label><input required placeholder="Orang Tua Atlet KU-IV" value={form.role_title} onChange={(e) => setForm({ ...form, role_title: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Rating (1-5)</label><input type="number" min={1} max={5} value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} style={cmsInput} /></div>
        </div>
        <div><label style={cmsLabel}>Isi Testimoni</label><textarea required rows={2} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} style={cmsInput} /></div>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" style={cmsPrimaryBtn}><Plus size={15} /><span>{form.id ? "Simpan Testimoni" : "Tambah Testimoni"}</span></button>
          {form.id && <button type="button" onClick={() => setForm({ name: "", role_title: "", content: "", rating: 5, sort_order: 1, is_active: true })} style={cmsSecondaryBtn}>Batal</button>}
        </div>
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {items.map((it) => (
          <div key={it.id} style={{ ...cmsCard, padding: 16, display: "grid", gap: 8 }}>
            <p style={{ margin: 0, fontSize: 13, color: "#334155", lineHeight: 1.5 }}>&ldquo;{it.content}&rdquo;</p>
            <div><strong style={{ fontSize: 13.5 }}>{it.name}</strong><div style={{ fontSize: 12, color: "#64748b" }}>{it.role_title}</div></div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" onClick={() => setForm(it)} style={cmsSecondaryBtn}><Edit2 size={13} /> Edit</button>
              <button type="button" onClick={() => del(it.id)} style={cmsDangerBtn}><Trash2 size={13} /> Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MenuManager({ onNotify }: { onNotify: NotifyFn }) {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ name: "", slug: "", url: "", sort_order: 1, is_visible: true });

  async function load() {
    const r = await apiFetch<any[]>("/api/v1/cms/menus");
    if (r.success && Array.isArray(r.data)) setItems(r.data);
  }
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const r = await apiFetch("/api/v1/cms/menus", { method: "POST", body: JSON.stringify(form) });
    if (r.success) {
      onNotify(form.id ? "Menu diperbarui!" : "Menu ditambahkan!");
      setForm({ name: "", slug: "", url: "", sort_order: items.length + 1, is_visible: true });
      load();
    } else onNotify(r.message || "Gagal menyimpan menu.", true);
  }

  async function del(id: number) {
    const r = await apiFetch(`/api/v1/cms/menus/${id}`, { method: "DELETE" });
    if (r.success) { onNotify("Menu dihapus."); load(); }
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={cmsHeaderCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={cmsIconBadge}><MenuIcon size={22} /></div>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Menu Navigasi Header</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#64748b" }}>Atur link navigasi di topbar website klub (mis. Program, Pelatih, Prestasi, Kontak).</p>
          </div>
        </div>
      </div>

      <form onSubmit={save} style={{ ...cmsCard, display: "grid", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
          <div><label style={cmsLabel}>Label Menu</label><input required placeholder="Program" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: form.slug || e.target.value.toLowerCase().replace(/\s+/g, "-") })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Slug</label><input required placeholder="program" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Target URL</label><input required placeholder="#program" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} style={cmsInput} /></div>
          <div><label style={cmsLabel}>Urutan</label><input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} style={cmsInput} /></div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" style={cmsPrimaryBtn}><Plus size={15} /><span>{form.id ? "Simpan Menu" : "Tambah Menu"}</span></button>
          {form.id && <button type="button" onClick={() => setForm({ name: "", slug: "", url: "", sort_order: 1, is_visible: true })} style={cmsSecondaryBtn}>Batal</button>}
        </div>
      </form>

      <div style={{ display: "grid", gap: 10 }}>
        {items.map((it) => (
          <div key={it.id} style={{ ...cmsCard, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div>
              <strong style={{ fontSize: 14 }}>{it.name}</strong>
              <span style={{ marginLeft: 10, fontSize: 12, color: "#64748b" }}>{it.url} · Urutan #{it.sort_order}</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" onClick={() => setForm(it)} style={cmsSecondaryBtn}><Edit2 size={13} /> Edit</button>
              <button type="button" onClick={() => del(it.id)} style={cmsDangerBtn}><Trash2 size={13} /> Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
