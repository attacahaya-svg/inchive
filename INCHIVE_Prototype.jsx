import { useState, useEffect } from "react";

// ─── Data & Constants ───
const C = {
  bg: "#0a0f1a", bgCard: "#111827", bgHover: "#1a2234",
  accent: "#5eead4", accentSoft: "#2dd4bf", glow: "rgba(94,234,212,0.15)", glow2: "rgba(94,234,212,0.06)",
  warm: "#fbbf24", rose: "#fb7185", lavender: "#a78bfa",
  text: "#e2e8f0", muted: "#94a3b8", dim: "#64748b",
  border: "#1e293b", borderL: "#334155",
};

const AREAS = [
  { id: "public", label: "Berbicara di Depan Umum", icon: "🎤", desc: "Presentasi, diskusi, menyampaikan pendapat" },
  { id: "career", label: "Karier & Profesional", icon: "💼", desc: "Melamar kerja, interview, memulai proyek" },
  { id: "social", label: "Relasi Sosial", icon: "👥", desc: "Memulai percakapan, menjalin pertemanan" },
  { id: "academic", label: "Akademik", icon: "📚", desc: "Ujian, tugas akhir, beasiswa, kompetisi" },
  { id: "creative", label: "Ekspresi Kreatif", icon: "🎨", desc: "Mengunggah karya, tampil, berbagi ide" },
  { id: "decision", label: "Pengambilan Keputusan", icon: "🧭", desc: "Menentukan jurusan, memulai sesuatu baru" },
];

const CHALL = {
  public: [
    { lv: 1, task: "Kirim satu pesan suara ke teman dekatmu hari ini", diff: "Mudah" },
    { lv: 2, task: "Ajukan satu pertanyaan di kelas atau forum online", diff: "Sedang" },
    { lv: 3, task: "Sampaikan pendapatmu dalam diskusi kelompok kecil", diff: "Sedang" },
    { lv: 4, task: "Presentasikan satu ide di depan 5 orang", diff: "Menantang" },
    { lv: 5, task: "Buka sesi tanya jawab setelah presentasimu", diff: "Berani" },
  ],
  career: [
    { lv: 1, task: "Update satu bagian di profil LinkedIn-mu", diff: "Mudah" },
    { lv: 2, task: "Kirim satu email lamaran yang sudah tertunda", diff: "Sedang" },
    { lv: 3, task: "Hubungi satu profesional di bidang yang kamu minati", diff: "Sedang" },
    { lv: 4, task: "Daftar satu kesempatan magang atau kompetisi", diff: "Menantang" },
    { lv: 5, task: "Hadiri networking event dan kenalkan dirimu ke 3 orang baru", diff: "Berani" },
  ],
  social: [
    { lv: 1, task: "Balas satu story teman dengan komentar tulus", diff: "Mudah" },
    { lv: 2, task: "Ajak teman lama yang sudah jarang kamu hubungi untuk ngobrol", diff: "Sedang" },
    { lv: 3, task: "Kenalan dengan satu orang baru di kelas atau komunitasmu", diff: "Sedang" },
    { lv: 4, task: "Sampaikan perasaan yang selama ini kamu pendam ke seseorang", diff: "Menantang" },
    { lv: 5, task: "Inisiasi rencana hangout dan undang 3+ orang", diff: "Berani" },
  ],
  academic: [
    { lv: 1, task: "Buka dan baca satu halaman materi yang selama ini kamu hindari", diff: "Mudah" },
    { lv: 2, task: "Kerjakan satu soal tanpa menunggu mood sempurna", diff: "Sedang" },
    { lv: 3, task: "Tanya dosen tentang materi yang belum kamu pahami", diff: "Sedang" },
    { lv: 4, task: "Daftarkan dirimu ke satu kompetisi atau beasiswa", diff: "Menantang" },
    { lv: 5, task: "Submit draft pertama tugasmu meskipun belum sempurna", diff: "Berani" },
  ],
  creative: [
    { lv: 1, task: "Buat satu karya kecil hari ini, untuk dirimu sendiri dulu", diff: "Mudah" },
    { lv: 2, task: "Kirim karyamu ke satu teman dekat untuk minta feedback", diff: "Sedang" },
    { lv: 3, task: "Upload satu karya di media sosialmu", diff: "Sedang" },
    { lv: 4, task: "Ikut satu open mic, pameran, atau kompetisi kreatif", diff: "Menantang" },
    { lv: 5, task: "Bagikan proses di balik karyamu, termasuk kegagalannya", diff: "Berani" },
  ],
  decision: [
    { lv: 1, task: "Tulis 3 opsi untuk satu keputusan yang sedang kamu tunda", diff: "Mudah" },
    { lv: 2, task: "Diskusikan keputusanmu dengan orang yang kamu percaya", diff: "Sedang" },
    { lv: 3, task: "Tetapkan deadline untuk satu keputusan yang tertunda", diff: "Sedang" },
    { lv: 4, task: "Ambil satu keputusan kecil yang sudah lama tertunda", diff: "Menantang" },
    { lv: 5, task: "Komitmen pada satu keputusan besar dan mulai langkah pertama", diff: "Berani" },
  ],
};

const SCALE = [
  { v: 1, l: "Tenang", c: C.accent },
  { v: 2, l: "Sedikit cemas", c: "#86efac" },
  { v: 3, l: "Cukup cemas", c: C.warm },
  { v: 4, l: "Cemas", c: "#fb923c" },
  { v: 5, l: "Sangat cemas", c: C.rose },
];

const CBT_Q = [
  { id: "fear", q: "Apa yang kamu takutkan sebelum melakukannya?", ph: "Tulis ketakutanmu..." },
  { id: "reality", q: "Apa yang benar-benar terjadi?", ph: "Ceritakan kenyataannya..." },
  { id: "lesson", q: "Apa yang kamu pelajari?", ph: "Refleksikan pelajarannya..." },
];

// ─── CSS ───
const css = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:${C.bg}}
::-webkit-scrollbar-thumb{background:${C.borderL};border-radius:3px}
@keyframes fu{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes fi{from{opacity:0}to{opacity:1}}
@keyframes si{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes gp{0%,100%{opacity:.3}50%{opacity:.6}}
textarea:focus{border-color:${C.accent}!important;outline:none}
`;

// ─── Helpers ───
const Orb = ({ t, l, s = 300, color = C.glow, d = 0 }) => (
  <div style={{
    position: "absolute", top: t, left: l, width: s, height: s, borderRadius: "50%",
    background: `radial-gradient(circle,${color} 0%,transparent 70%)`,
    filter: "blur(60px)", pointerEvents: "none", animation: `gp 6s ease ${d}s infinite`, opacity: .3, zIndex: 0,
  }} />
);

const Btn = ({ children, onClick, v = "p", s = {}, dis = false }) => {
  const base = { fontFamily: "Outfit", fontSize: 14, fontWeight: 600, border: "none", borderRadius: 12, cursor: dis ? "not-allowed" : "pointer", transition: "all .3s", display: "inline-flex", alignItems: "center", gap: 8, opacity: dis ? .4 : 1 };
  const vs = {
    p: { ...base, background: C.accent, color: C.bg, padding: "12px 24px" },
    s: { ...base, background: C.glow, color: C.accent, padding: "10px 20px" },
    w: { ...base, background: C.warm, color: C.bg, padding: "12px 24px" },
    g: { ...base, background: "transparent", color: C.muted, padding: "10px 16px", border: `1px solid ${C.border}` },
  };
  return <button onClick={dis ? undefined : onClick} style={{ ...vs[v], ...s }}>{children}</button>;
};

const Card = ({ children, s = {}, d = 0 }) => (
  <div style={{
    background: C.bgCard, borderRadius: 16, padding: 24,
    border: `1px solid ${C.border}`, animation: `fu .5s ease ${d}s both`, transition: "border-color .3s", ...s,
  }}>{children}</div>
);

const Bar = ({ val, max, color = C.accent, h = 6 }) => (
  <div style={{ width: "100%", height: h, background: C.border, borderRadius: h / 2, overflow: "hidden" }}>
    <div style={{ width: `${Math.min((val / max) * 100, 100)}%`, height: "100%", background: `linear-gradient(90deg,${color},${C.accentSoft})`, borderRadius: h / 2, transition: "width .8s ease" }} />
  </div>
);

const Tag = ({ label, color }) => (
  <span style={{ fontFamily: "Outfit", fontSize: 10, fontWeight: 500, color, background: color + "18", padding: "2px 8px", borderRadius: 100 }}>{label}</span>
);

const Sub = ({ children, color = C.accent }) => (
  <p style={{ fontFamily: "Outfit", fontSize: 12, color, fontWeight: 500, letterSpacing: .8, textTransform: "uppercase", marginBottom: 4 }}>{children}</p>
);

const H = ({ children }) => (
  <h3 style={{ fontFamily: "Outfit", fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 4, lineHeight: 1.3 }}>{children}</h3>
);

const Dim = ({ children, s = {} }) => (
  <p style={{ fontFamily: "Outfit", fontSize: 12, color: C.dim, lineHeight: 1.5, ...s }}>{children}</p>
);

const Disclaimer = () => (
  <div style={{
    position: "fixed", bottom: 0, left: 0, right: 0, background: `${C.bg}f0`,
    backdropFilter: "blur(10px)", borderTop: `1px solid ${C.border}`, padding: "8px 20px", textAlign: "center", zIndex: 10,
  }}>
    <p style={{ fontFamily: "Outfit", fontSize: 10, color: C.dim, maxWidth: 560, margin: "0 auto", lineHeight: 1.4 }}>
      INCHIVE adalah platform edukatif, <strong style={{ color: C.muted }}>bukan alat diagnosis klinis</strong>. Konten dirancang bersama psikolog profesional. Jika kamu membutuhkan bantuan, hubungi tenaga kesehatan mental.
    </p>
  </div>
);

// ─── Pages ───

function Landing({ go }) {
  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "40px 20px" }}>
      <Orb t="-10%" l="-10%" s={500} />
      <Orb t="60%" l="70%" s={400} color="rgba(251,191,36,.07)" d={2} />
      <Orb t="30%" l="50%" s={350} color="rgba(167,139,250,.05)" d={4} />

      <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 600 }}>
        <div style={{ animation: "fu .8s ease both", marginBottom: 16 }}>
          <span style={{ fontFamily: "Outfit", fontSize: 12, fontWeight: 500, color: C.accent, background: C.glow, padding: "6px 16px", borderRadius: 100, letterSpacing: 1.5, textTransform: "uppercase" }}>
            Digital Micro-Courage System
          </span>
        </div>

        <h1 style={{ fontFamily: "Outfit", fontSize: "clamp(44px,8vw,72px)", fontWeight: 800, color: C.text, lineHeight: 1.05, marginBottom: 8, animation: "fu .8s ease .15s both" }}>
          INCH<span style={{ color: C.accent }}>IVE</span>
        </h1>

        <p style={{ fontFamily: "Lora", fontSize: "clamp(16px,3vw,20px)", fontStyle: "italic", color: C.muted, lineHeight: 1.6, marginBottom: 12, animation: "fu .8s ease .3s both" }}>
          Satu inci keberanian hari ini,<br />satu langkah lebih dekat ke versi terbaikmu.
        </p>

        <p style={{ fontFamily: "Outfit", fontSize: 14, color: C.dim, lineHeight: 1.7, marginBottom: 36, maxWidth: 480, margin: "0 auto 36px", animation: "fu .8s ease .45s both" }}>
          Kamu nggak harus langsung berani. Cukup mulai dari satu langkah kecil yang terasa mungkin — lalu ulangi besok, dan besoknya lagi.
        </p>

        <div style={{ animation: "fu .8s ease .6s both" }}>
          <Btn onClick={go} s={{ padding: "16px 40px", fontSize: 16, borderRadius: 14 }}>Mulai Perjalananmu →</Btn>
        </div>

        <div style={{ marginTop: 48, display: "flex", justifyContent: "center", gap: 40, animation: "fu .8s ease .75s both", flexWrap: "wrap" }}>
          {[{ n: "4", l: "Fitur Terintegrasi" }, { n: "∞", l: "Langkah Kecil" }, { n: "1", l: "Inci Per Hari" }].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Outfit", fontSize: 28, fontWeight: 700, color: C.accent }}>{s.n}</div>
              <div style={{ fontFamily: "Outfit", fontSize: 11, color: C.dim, marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 24, fontFamily: "Outfit", fontSize: 11, color: C.dim, textAlign: "center", animation: "fi 1s ease 1.2s both", zIndex: 1, maxWidth: 440, lineHeight: 1.5, padding: "0 20px" }}>
        INCHIVE adalah platform edukatif, bukan alat diagnosis. Konten dirancang bersama psikolog profesional.
      </div>
    </div>
  );
}

function Onboard({ go }) {
  const [sel, setSel] = useState(null);
  return (
    <div style={{ minHeight: "100vh", background: C.bg, padding: "60px 20px", position: "relative", overflow: "hidden" }}>
      <Orb t="-5%" l="60%" s={400} />
      <div style={{ maxWidth: 660, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 36, animation: "fu .6s ease both" }}>
          <Sub>Langkah Pertama</Sub>
          <h2 style={{ fontFamily: "Outfit", fontSize: 26, fontWeight: 700, color: C.text, marginBottom: 6 }}>
            Area mana yang paling sering<br />membuatmu menunda?
          </h2>
          <Dim>Pilih satu. Nggak ada jawaban salah — ini soal jujur sama diri sendiri.</Dim>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 10 }}>
          {AREAS.map((a, i) => (
            <div key={a.id} onClick={() => setSel(a.id)} style={{
              background: sel === a.id ? C.glow : C.bgCard,
              border: `1.5px solid ${sel === a.id ? C.accent : C.border}`,
              borderRadius: 14, padding: "16px 18px", cursor: "pointer",
              transition: "all .3s", animation: `fu .4s ease ${i * .05}s both`,
              display: "flex", alignItems: "flex-start", gap: 12,
            }}>
              <span style={{ fontSize: 26 }}>{a.icon}</span>
              <div>
                <div style={{ fontFamily: "Outfit", fontSize: 14, fontWeight: 600, color: sel === a.id ? C.accent : C.text, marginBottom: 3 }}>{a.label}</div>
                <div style={{ fontFamily: "Outfit", fontSize: 11, color: C.dim, lineHeight: 1.4 }}>{a.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {sel && (
          <div style={{ textAlign: "center", marginTop: 28, animation: "si .3s ease both" }}>
            <Btn onClick={() => go(sel)} s={{ padding: "14px 36px" }}>Bangun Courage Track-mu →</Btn>
          </div>
        )}
      </div>
    </div>
  );
}

function Main({ area }) {
  const [tab, setTab] = useState("path");
  const [lv, setLv] = useState(1);
  const [done, setDone] = useState([]);
  const [fin, setFin] = useState(false);
  const [ab, setAb] = useState(null);
  const [aa, setAa] = useState(null);
  const [ref, setRef] = useState({ fear: "", reality: "", lesson: "" });
  const [saved, setSaved] = useState(false);
  const [streak, setStreak] = useState(3);

  const ch = CHALL[area] || CHALL.public;
  const cur = ch.find(c => c.lv === lv);
  const info = AREAS.find(a => a.id === area);

  const weekly = [
    { d: "Sen", b: 4, a: 3 }, { d: "Sel", b: 4, a: 2 }, { d: "Rab", b: 3, a: 2 },
    { d: "Kam", b: 0, a: 0 }, { d: "Jum", b: 0, a: 0 }, { d: "Sab", b: 0, a: 0 }, { d: "Min", b: 0, a: 0 },
  ];

  const complete = () => {
    if (ab && aa) {
      setFin(true);
      if (!done.includes(lv)) setDone([...done, lv]);
      setStreak(s => s + 1);
      setTab("reflect");
    }
  };

  const saveRef = () => { setSaved(true); setTimeout(() => setTab("dashboard"), 700); };

  const nextLv = () => {
    if (lv < 5) {
      setLv(lv + 1); setFin(false); setAb(null); setAa(null);
      setRef({ fear: "", reality: "", lesson: "" }); setSaved(false); setTab("path");
    }
  };

  const Nav = ({ label, icon, id }) => (
    <button onClick={() => setTab(id)} style={{
      padding: "9px 14px", border: "none", borderRadius: 10,
      background: tab === id ? C.glow : "transparent",
      color: tab === id ? C.accent : C.dim,
      fontFamily: "Outfit", fontSize: 12, fontWeight: tab === id ? 600 : 400,
      cursor: "pointer", transition: "all .3s", display: "flex", alignItems: "center", gap: 5,
      borderBottom: tab === id ? `2px solid ${C.accent}` : "2px solid transparent",
    }}>
      <span style={{ fontSize: 14 }}>{icon}</span>{label}
    </button>
  );

  const ScaleBtn = ({ scale, selected, set }) => (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {SCALE.map(s => (
        <button key={s.v} onClick={() => set(s.v)} style={{
          padding: "7px 14px", borderRadius: 10, border: `1.5px solid ${selected === s.v ? s.c : C.border}`,
          background: selected === s.v ? s.c + "18" : "transparent",
          color: selected === s.v ? s.c : C.muted,
          fontFamily: "Outfit", fontSize: 11, fontWeight: 500, cursor: "pointer", transition: "all .2s",
        }}>
          {s.v}. {s.l}
        </button>
      ))}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.bg, position: "relative", overflow: "hidden" }}>
      <Orb t="-5%" l="-5%" s={350} />
      <Orb t="70%" l="80%" s={280} color="rgba(167,139,250,.04)" d={3} />

      {/* Header */}
      <div style={{ position: "sticky", top: 0, zIndex: 10, background: `${C.bg}ee`, backdropFilter: "blur(20px)", borderBottom: `1px solid ${C.border}`, padding: "11px 20px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "Outfit", fontSize: 18, fontWeight: 800, color: C.text }}>INCH<span style={{ color: C.accent }}>IVE</span></span>
            <span style={{ fontFamily: "Outfit", fontSize: 10, color: C.accent, background: C.glow, padding: "3px 10px", borderRadius: 100, fontWeight: 500 }}>{info?.icon} {info?.label}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontSize: 13 }}>🔥</span>
            <span style={{ fontFamily: "Outfit", fontSize: 13, fontWeight: 600, color: C.warm }}>{streak} hari</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "10px 20px 0", display: "flex", gap: 3, overflowX: "auto" }}>
        <Nav label="Inch Path" icon="🗺️" id="path" />
        <Nav label="Daily Inch" icon="⚡" id="daily" />
        <Nav label="Refleksi" icon="📝" id="reflect" />
        <Nav label="Dashboard" icon="📊" id="dashboard" />
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "18px 20px 90px" }}>

        {/* PATH */}
        {tab === "path" && (
          <div style={{ animation: "fi .4s ease" }}>
            <Card>
              <Sub>🗺️ Personal Courage Track</Sub>
              <H>Peta Perjalananmu</H>
              <Dim s={{ marginBottom: 16 }}>Setiap level dirancang oleh tim psikolog kami — meningkat secara aman dan bertahap.</Dim>
              <Bar val={done.length} max={5} h={8} />
              <Dim s={{ marginTop: 6 }}>{done.length} dari 5 level selesai</Dim>
            </Card>

            <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
              {ch.map((c, i) => {
                const comp = done.includes(c.lv);
                const curr = c.lv === lv;
                const lock = c.lv > lv && !comp;
                return (
                  <Card key={c.lv} d={.06 * (i + 1)} s={{
                    opacity: lock ? .35 : 1,
                    borderColor: curr ? C.accent : comp ? C.accentSoft + "44" : C.border,
                    position: "relative", overflow: "hidden",
                    background: curr ? C.bgHover : C.bgCard,
                  }}>
                    {curr && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${C.accent},${C.lavender})` }} />}
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <div style={{
                        width: 38, height: 38, borderRadius: 11, flexShrink: 0,
                        background: comp ? C.accent : curr ? C.glow : C.border,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: comp ? C.bg : curr ? C.accent : C.dim,
                        fontFamily: "Outfit", fontWeight: 700, fontSize: 15,
                      }}>
                        {comp ? "✓" : c.lv}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                          <span style={{ fontFamily: "Outfit", fontSize: 13, fontWeight: 600, color: curr ? C.accent : C.text }}>Level {c.lv}</span>
                          <Tag label={c.diff} color={c.diff === "Berani" ? C.rose : c.diff === "Menantang" ? C.warm : C.dim} />
                        </div>
                        <p style={{ fontFamily: "Outfit", fontSize: 12, color: C.muted, lineHeight: 1.5 }}>
                          {lock ? "🔒  Selesaikan level sebelumnya dulu" : c.task}
                        </p>
                        {curr && !fin && <Btn onClick={() => setTab("daily")} v="s" s={{ marginTop: 10, fontSize: 11 }}>Ambil Tantangan Ini →</Btn>}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* DAILY */}
        {tab === "daily" && (
          <div style={{ animation: "fi .4s ease" }}>
            <Card>
              <Sub color={C.warm}>⚡ Tantangan Hari Ini — Level {lv}</Sub>
              <H>{cur?.task}</H>
              <Dim>Nggak harus sempurna. Yang penting kamu mencoba.</Dim>
            </Card>

            {!fin ? (
              <>
                <Card d={.1} s={{ marginTop: 14 }}>
                  <p style={{ fontFamily: "Outfit", fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 3 }}>Sebelum mulai — seberapa cemas kamu?</p>
                  <Dim s={{ marginBottom: 12 }}>Skala refleksi ini dirancang psikolog, bukan alat diagnosis.</Dim>
                  <ScaleBtn selected={ab} set={setAb} />
                </Card>

                {ab && (
                  <Card s={{ marginTop: 14, animation: "si .3s ease both" }}>
                    <p style={{ fontFamily: "Outfit", fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 3 }}>Setelah melakukannya — bagaimana perasaanmu?</p>
                    <Dim s={{ marginBottom: 12 }}>Jawab ini setelah kamu benar-benar mencoba tantangannya.</Dim>
                    <ScaleBtn selected={aa} set={setAa} />
                  </Card>
                )}

                {ab && aa && (
                  <div style={{ textAlign: "center", marginTop: 18, animation: "si .3s ease both" }}>
                    <Btn onClick={complete} v="w" s={{ padding: "14px 32px" }}>✓ Tantangan Selesai!</Btn>
                  </div>
                )}
              </>
            ) : (
              <Card d={.1} s={{ marginTop: 14, textAlign: "center", border: `1px solid ${C.accent}44` }}>
                <div style={{ fontSize: 36, marginBottom: 10, animation: "fl 3s ease infinite" }}>🎉</div>
                <h3 style={{ fontFamily: "Outfit", fontSize: 18, fontWeight: 700, color: C.accent, marginBottom: 6 }}>Kamu berhasil!</h3>
                <p style={{ fontFamily: "Outfit", fontSize: 12, color: C.muted }}>
                  Kecemasan: <strong style={{ color: SCALE[ab - 1]?.c }}>{SCALE[ab - 1]?.l}</strong> → <strong style={{ color: SCALE[aa - 1]?.c }}>{SCALE[aa - 1]?.l}</strong>
                </p>
                {aa < ab && <p style={{ fontFamily: "Lora", fontSize: 13, fontStyle: "italic", color: C.accent, marginTop: 8 }}>Rasa takut itu sering lebih besar di kepala daripada kenyataannya.</p>}
                <Btn onClick={() => setTab("reflect")} v="s" s={{ marginTop: 14 }}>Lanjut ke Refleksi →</Btn>
              </Card>
            )}
          </div>
        )}

        {/* REFLECT */}
        {tab === "reflect" && (
          <div style={{ animation: "fi .4s ease" }}>
            <Card>
              <Sub color={C.lavender}>📝 Reflection Log</Sub>
              <H>Restrukturisasi Pikiran</H>
              <Dim>Pertanyaan ini dikembangkan bersama psikolog untuk membantumu melihat ketakutan secara lebih realistis.</Dim>
            </Card>

            {CBT_Q.map((q, i) => (
              <Card key={q.id} d={.08 * (i + 1)} s={{ marginTop: 10 }}>
                <label style={{ fontFamily: "Outfit", fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 6, display: "block" }}>
                  {i + 1}. {q.q}
                </label>
                <textarea value={ref[q.id]} onChange={e => setRef({ ...ref, [q.id]: e.target.value })} placeholder={q.ph} rows={3}
                  style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: 12, color: C.text, fontFamily: "Outfit", fontSize: 12, resize: "vertical", outline: "none", transition: "border-color .3s" }} />
              </Card>
            ))}

            {!saved ? (
              <div style={{ textAlign: "center", marginTop: 18 }}>
                <Btn onClick={saveRef} dis={!ref.fear || !ref.reality || !ref.lesson} s={{ padding: "14px 32px" }}>Simpan Refleksi ✓</Btn>
              </div>
            ) : (
              <Card s={{ marginTop: 14, textAlign: "center", border: `1px solid ${C.lavender}44`, animation: "si .3s ease both" }}>
                <div style={{ fontSize: 26, marginBottom: 6 }}>💜</div>
                <p style={{ fontFamily: "Outfit", fontSize: 14, fontWeight: 600, color: C.lavender }}>Refleksi tersimpan</p>
                <Dim s={{ marginTop: 4 }}>Setiap kali kamu menulis ini, kamu melatih otakmu berpikir lebih realistis.</Dim>
              </Card>
            )}
          </div>
        )}

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div style={{ animation: "fi .4s ease" }}>
            <Card>
              <Sub>📊 Courage Analytics</Sub>
              <H>Progres Keberanianmu</H>
              <Dim>Ini bukan penilaian klinis — ini cermin untuk melihat seberapa jauh kamu sudah melangkah.</Dim>
            </Card>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 14 }}>
              {[
                { l: "Streak", v: `${streak} hari`, i: "🔥", c: C.warm },
                { l: "Level", v: `${lv}/5`, i: "📈", c: C.accent },
                { l: "Selesai", v: `${done.length}`, i: "✓", c: C.accentSoft },
              ].map((st, i) => (
                <Card key={i} d={.08 * (i + 1)} s={{ textAlign: "center", padding: 14 }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{st.i}</div>
                  <div style={{ fontFamily: "Outfit", fontSize: 18, fontWeight: 700, color: st.c }}>{st.v}</div>
                  <div style={{ fontFamily: "Outfit", fontSize: 10, color: C.dim, marginTop: 2 }}>{st.l}</div>
                </Card>
              ))}
            </div>

            <Card d={.3} s={{ marginTop: 14 }}>
              <p style={{ fontFamily: "Outfit", fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 14 }}>Tingkat Kecemasan Minggu Ini</p>
              <div style={{ display: "flex", alignItems: "end", gap: 6, height: 110 }}>
                {weekly.map((w, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                    <div style={{ display: "flex", gap: 2, alignItems: "end", height: 85 }}>
                      <div style={{ width: 11, borderRadius: "3px 3px 0 0", height: w.b ? `${(w.b / 5) * 85}px` : 3, background: w.b ? C.rose + "80" : C.border, transition: "height .6s" }} />
                      <div style={{ width: 11, borderRadius: "3px 3px 0 0", height: w.a ? `${(w.a / 5) * 85}px` : 3, background: w.a ? C.accent + "80" : C.border, transition: "height .6s" }} />
                    </div>
                    <span style={{ fontFamily: "Outfit", fontSize: 9, color: C.dim }}>{w.d}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
                {[{ l: "Sebelum", c: C.rose + "80" }, { l: "Sesudah", c: C.accent + "80" }].map((x, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <div style={{ width: 7, height: 7, borderRadius: 2, background: x.c }} />
                    <span style={{ fontFamily: "Outfit", fontSize: 10, color: C.dim }}>{x.l}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card d={.4} s={{ marginTop: 14, textAlign: "center", background: `linear-gradient(135deg,${C.bgCard},${C.bgHover})` }}>
              <p style={{ fontFamily: "Lora", fontSize: 15, fontStyle: "italic", color: C.muted, lineHeight: 1.6 }}>
                "Kamu nggak harus menunggu rasa takut hilang untuk mulai bergerak. Cukup satu inci — sisanya akan mengikuti."
              </p>
              <p style={{ fontFamily: "Outfit", fontSize: 11, color: C.dim, marginTop: 6 }}>— Filosofi INCHIVE</p>
            </Card>

            {done.length > 0 && lv < 5 && (
              <div style={{ textAlign: "center", marginTop: 18 }}>
                <Btn onClick={nextLv}>Lanjut ke Level {lv + 1} →</Btn>
              </div>
            )}
          </div>
        )}
      </div>

      <Disclaimer />
    </div>
  );
}

// ─── Root ───
export default function App() {
  const [pg, setPg] = useState("landing");
  const [area, setArea] = useState(null);

  return (
    <div>
      <style>{css}</style>
      {pg === "landing" && <Landing go={() => setPg("onboard")} />}
      {pg === "onboard" && <Onboard go={a => { setArea(a); setPg("app"); }} />}
      {pg === "app" && <Main area={area} />}
    </div>
  );
}
