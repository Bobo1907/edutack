import React, { useState, useEffect, useMemo } from "react";
import { Search, Lock, Unlock, Plus, Trash2, X, PlayCircle, ExternalLink, Sparkles } from "lucide-react";

const STORAGE_KEY = "edutrack:tutorials";
const ADMIN_CODE = "edutrack2026"; // change ce code avant de partager l'appli publiquement

const CATEGORIES = [
  "Inscriptions",
  "Notes & Bulletins",
  "Paiements",
  "Emploi du temps",
  "Communication",
  "Statistiques",
];

const C = {
  paper: "#F3EEE0",
  paperDeep: "#EAE2CC",
  card: "#FFFDF7",
  ink: "#2B3A2E",
  inkSoft: "#5E6E5F",
  kaki: "#C0A05A",
  kakiDark: "#8C723C",
  kakiPale: "#E8D9AC",
  bleu: "#3E6B99",
  bleuDark: "#254A6E",
  bleuPale: "#BBD4E8",
  corail: "#D66A44",
  sunGold: "#E8B84B",
  leaf: "#7FA06B",
  border: "#DDD2AE",
};

function BrushUnderline({ color = C.kaki, width = 150 }) {
  return (
    <svg width={width} height="14" viewBox="0 0 150 14" style={{ display: "block" }}>
      <path
        d="M2 9 C 32 2, 62 12, 92 6 S 138 2, 148 8"
        stroke={color}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WatercolorDefs() {
  return (
    <defs>
      <filter id="wc-edge" x="-30%" y="-30%" width="160%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="2" seed="7" result="n1" />
        <feDisplacementMap in="SourceGraphic" in2="n1" scale="6" />
      </filter>
      <filter id="wc-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <radialGradient id="sunGlow" cx="50%" cy="45%" r="60%">
        <stop offset="0%" stopColor={C.sunGold} stopOpacity="0.55" />
        <stop offset="100%" stopColor={C.sunGold} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function HeroIllustration() {
  return (
    <svg viewBox="0 0 460 380" className="w-full h-auto" role="img" aria-label="Illustration d'élèves qui apprennent ensemble avec une tablette">
      <WatercolorDefs />
      {/* atmosphere washes */}
      <circle cx="340" cy="70" r="120" fill="url(#sunGlow)" />
      <ellipse cx="230" cy="330" rx="190" ry="20" fill={C.kakiDark} opacity="0.14" filter="url(#wc-edge)" />
      <g filter="url(#wc-soft)" opacity="0.5">
        <circle cx="70" cy="60" r="50" fill={C.bleuPale} />
        <circle cx="380" cy="220" r="60" fill={C.leaf} opacity="0.35" />
      </g>

      {/* schoolhouse */}
      <g filter="url(#wc-edge)" opacity="0.95">
        <rect x="34" y="120" width="140" height="100" fill={C.kakiPale} opacity="0.8" />
        <polygon points="28,122 104,68 180,122" fill={C.corail} opacity="0.65" />
        <rect x="78" y="160" width="30" height="50" fill={C.kakiDark} opacity="0.55" />
        <rect x="120" y="150" width="24" height="24" fill={C.bleuPale} opacity="0.7" />
        <rect x="48" y="150" width="20" height="20" fill={C.bleuPale} opacity="0.7" />
      </g>
      {/* tree */}
      <g filter="url(#wc-edge)">
        <ellipse cx="400" cy="150" rx="42" ry="46" fill={C.leaf} opacity="0.75" />
        <ellipse cx="420" cy="120" rx="30" ry="32" fill={C.leaf} opacity="0.6" />
        <rect x="392" y="185" width="12" height="40" fill={C.kakiDark} opacity="0.6" />
      </g>

      {/* boy in kaki uniform, waving */}
      <g filter="url(#wc-edge)">
        <ellipse cx="280" cy="215" rx="30" ry="32" fill="#B37F52" />
        <path d="M250 204 Q280 170 310 204 Q310 178 280 170 Q250 178 250 204Z" fill="#2A1D14" />
        <circle cx="271" cy="216" r="3" fill={C.ink} />
        <circle cx="291" cy="216" r="3" fill={C.ink} />
        <path d="M270 226 Q280 232 292 225" stroke={C.ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M248 250 Q280 228 312 250 L322 330 Q280 350 240 330 Z" fill={C.kaki} />
        <rect x="264" y="250" width="16" height="26" fill={C.kakiDark} opacity="0.55" />
        <path d="M312 258 Q340 246 348 216" stroke="#B37F52" strokeWidth="14" fill="none" strokeLinecap="round" />
        <rect x="240" y="328" width="42" height="16" fill={C.kakiDark} />
        <rect x="280" y="328" width="42" height="16" fill={C.kakiDark} />
      </g>

      {/* girl in blue uniform */}
      <g filter="url(#wc-edge)">
        <ellipse cx="178" cy="222" rx="29" ry="31" fill="#C68F5C" />
        <path d="M148 212 Q178 164 208 212 Q212 190 178 176 Q144 190 148 212Z" fill="#241A12" />
        <path d="M146 214 Q140 250 152 260" stroke="#241A12" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M210 214 Q216 250 204 260" stroke="#241A12" strokeWidth="10" fill="none" strokeLinecap="round" />
        <circle cx="169" cy="223" r="3" fill={C.ink} />
        <circle cx="189" cy="223" r="3" fill={C.ink} />
        <path d="M168 233 Q178 239 190 232" stroke={C.ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M148 256 Q178 276 208 256 L218 336 Q178 358 138 336 Z" fill={C.bleu} />
        <path d="M156 256 L140 312" stroke={C.bleuDark} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M200 256 L216 312" stroke={C.bleuDark} strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>

      {/* shared tablet glowing softly */}
      <g filter="url(#wc-edge)">
        <rect x="210" y="256" width="52" height="38" rx="5" fill="#FFFDF8" stroke={C.ink} strokeOpacity="0.15" />
        <polygon points="228,266 228,284 246,275" fill={C.corail} opacity="0.85" />
      </g>
      <circle cx="236" cy="275" r="34" fill={C.sunGold} opacity="0.18" filter="url(#wc-soft)" />

      {/* floating sparkle accents */}
      <g opacity="0.7">
        <path d="M370 60 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill={C.sunGold} />
        <path d="M60 250 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill={C.corail} />
      </g>
    </svg>
  );
}

function EmptyStateIllustration() {
  return (
    <svg viewBox="0 0 300 220" className="w-44 h-auto mx-auto" role="img" aria-label="Tableau de classe vide, prêt pour un premier cours">
      <WatercolorDefs />
      <g filter="url(#wc-edge)">
        <rect x="55" y="35" width="190" height="115" rx="6" fill={C.bleuDark} opacity="0.9" />
        <rect x="55" y="35" width="190" height="115" rx="6" fill="none" stroke={C.kaki} strokeWidth="7" />
        <path d="M85 85 Q120 62 155 88" stroke="#F3EEE0" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M165 108 L220 108" stroke="#F3EEE0" strokeWidth="3" opacity="0.55" />
        <path d="M85 118 L140 118" stroke="#F3EEE0" strokeWidth="3" opacity="0.4" />
      </g>
      <rect x="122" y="152" width="56" height="12" rx="2" fill={C.kakiDark} opacity="0.8" />
      <g filter="url(#wc-edge)" opacity="0.85">
        <rect x="70" y="176" width="26" height="34" fill={C.corail} opacity="0.65" />
        <rect x="204" y="172" width="26" height="38" fill={C.leaf} opacity="0.6" />
      </g>
    </svg>
  );
}

const CATEGORY_ICON_SHAPES = {
  "Inscriptions": (p) => <path d={p} />,
};

function CategoryGlyph({ category, size = 46 }) {
  const map = {
    "Inscriptions": (
      <>
        <rect x="10" y="8" width="26" height="32" rx="2" fill={C.card} stroke={C.kakiDark} strokeWidth="2" />
        <path d="M15 17h16M15 23h16M15 29h10" stroke={C.kaki} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M30 30l3 3 6-7" stroke={C.corail} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    "Notes & Bulletins": (
      <>
        <path d="M23 6 L38 14 L23 22 L8 14 Z" fill={C.bleuPale} stroke={C.bleuDark} strokeWidth="2" />
        <path d="M14 17 v9 q9 5 18 0 v-9" fill="none" stroke={C.bleuDark} strokeWidth="2" />
      </>
    ),
    "Paiements": (
      <>
        <circle cx="23" cy="23" r="15" fill={C.kakiPale} stroke={C.kakiDark} strokeWidth="2" />
        <path d="M23 15v16M18 19c0-2.5 2-4 5-4s5 1.4 5 3.4-2 3-5 3.6-5 1.7-5 3.6c0 2 2 3.4 5 3.4s5-1.5 5-4" stroke={C.corail} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </>
    ),
    "Emploi du temps": (
      <>
        <rect x="9" y="10" width="28" height="26" rx="3" fill={C.card} stroke={C.bleuDark} strokeWidth="2" />
        <path d="M9 18h28" stroke={C.bleuDark} strokeWidth="2" />
        <path d="M16 6v8M30 6v8" stroke={C.corail} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="18" cy="27" r="2" fill={C.kaki} />
        <circle cx="26" cy="27" r="2" fill={C.kaki} />
        <circle cx="18" cy="32" r="2" fill={C.kaki} opacity="0.5" />
      </>
    ),
    "Communication": (
      <>
        <path d="M8 12h30a2 2 0 012 2v14a2 2 0 01-2 2H20l-8 7v-7H8a2 2 0 01-2-2V14a2 2 0 012-2z" fill={C.bleuPale} stroke={C.bleuDark} strokeWidth="2" />
        <path d="M12 19h20M12 25h13" stroke={C.bleuDark} strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    "Statistiques": (
      <>
        <path d="M9 37V16M20 37V9M31 37V22" stroke={C.kakiDark} strokeWidth="5" strokeLinecap="round" />
        <path d="M6 37h34" stroke={C.ink} strokeOpacity="0.3" strokeWidth="2" />
      </>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 46 46" filter="url(#wc-edge)">
      <WatercolorDefs />
      {map[category] || map["Statistiques"]}
    </svg>
  );
}

function detectPlayer(url) {
  if (!url) return null;
  const lower = url.toLowerCase();
  const videoExt = [".mp4", ".webm", ".ogg", ".mov", ".m3u8"];
  if (videoExt.some((ext) => lower.includes(ext))) return "file";
  return "embed";
}

export default function EduTrackTuto() {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [selected, setSelected] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    title: "",
    category: CATEGORIES[0],
    description: "",
    videoUrl: "",
    thumbnailUrl: "",
    duration: "",
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get(STORAGE_KEY, true);
        if (res && res.value) setTutorials(JSON.parse(res.value));
      } catch (e) {
        // pas encore de données, on part d'une liste vide
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function persist(list) {
    setTutorials(list);
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(list), true);
    } catch (e) {
      console.error("Erreur de sauvegarde", e);
    }
  }

  function handleLogin() {
    if (codeInput === ADMIN_CODE) {
      setIsAdmin(true);
      setShowLogin(false);
      setCodeInput("");
      setLoginError("");
    } else {
      setLoginError("Code incorrect.");
    }
  }

  async function handleAddTutorial(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.videoUrl.trim()) {
      setFormError("Merci de renseigner au moins un titre et un lien de vidéo avant de publier.");
      return;
    }
    setFormError("");
    setSaving(true);
    const newTuto = {
      id: `t_${Date.now()}`,
      ...form,
      createdAt: new Date().toISOString(),
    };
    await persist([newTuto, ...tutorials]);
    setForm({ title: "", category: CATEGORIES[0], description: "", videoUrl: "", thumbnailUrl: "", duration: "" });
    setSaving(false);
    setShowForm(false);
  }

  async function handleDelete(id) {
    await persist(tutorials.filter((t) => t.id !== id));
    if (selected && selected.id === id) setSelected(null);
  }

  const filtered = useMemo(() => {
    return tutorials.filter((t) => {
      const matchesCat = activeCategory === "Tous" || t.category === activeCategory;
      const matchesQuery =
        !query.trim() ||
        t.title.toLowerCase().includes(query.toLowerCase()) ||
        (t.description || "").toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [tutorials, activeCategory, query]);

  return (
    <div style={{ background: `linear-gradient(180deg, ${C.paper} 0%, ${C.paperDeep} 100%)`, color: C.ink, minHeight: "100%", fontFamily: "'Work Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap');
        .ett-display { font-family: 'Fraunces', serif; }
        .ett-mono { font-family: 'Space Mono', monospace; }
        .ett-card { transition: transform .22s ease, box-shadow .22s ease; animation: ettRise .5s ease both; }
        .ett-card:hover { transform: translateY(-5px) rotate(-0.3deg); box-shadow: 0 16px 30px rgba(43,58,46,0.16); }
        .ett-chip { transition: background .15s ease, color .15s ease, transform .15s ease; }
        .ett-chip:hover { transform: translateY(-1px); }
        .ett-btn:focus-visible, .ett-chip:focus-visible, .ett-card:focus-visible { outline: 3px solid ${C.bleu}; outline-offset: 2px; }
        .ett-hero-float { animation: ettFloat 6s ease-in-out infinite; }
        @keyframes ettRise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ettFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        @media (prefers-reduced-motion: reduce) {
          .ett-card, .ett-hero-float { animation: none !important; }
        }
      `}</style>

      {/* header */}
      <header className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2">
          <Sparkles size={20} color={C.corail} />
          <span className="ett-display" style={{ fontSize: 20, fontWeight: 600 }}>EduTrack Tuto</span>
        </div>
        <button
          className="ett-btn flex items-center gap-2 px-3 py-2 rounded-full text-sm"
          style={{ background: isAdmin ? C.bleu : "transparent", color: isAdmin ? "#fff" : C.inkSoft, border: `1px solid ${isAdmin ? C.bleu : C.border}` }}
          onClick={() => (isAdmin ? setIsAdmin(false) : setShowLogin(true))}
        >
          {isAdmin ? <Unlock size={15} /> : <Lock size={15} />}
          {isAdmin ? "Mode admin actif" : "Espace admin"}
        </button>
      </header>

      {/* hero */}
      <section className="px-6 py-12" style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="grid md:grid-cols-2 gap-10 items-center" style={{ display: "grid" }}>
          <div>
            <p className="ett-mono" style={{ fontSize: 12, letterSpacing: 1.5, color: C.corail, textTransform: "uppercase" }}>
              Formation en ligne
            </p>
            <h1 className="ett-display" style={{ fontSize: 42, lineHeight: 1.08, marginTop: 10, marginBottom: 8 }}>
              Apprends ton logiciel de gestion scolaire, un tuto à la fois.
            </h1>
            <BrushUnderline />
            <p style={{ marginTop: 16, color: C.inkSoft, fontSize: 15.5, maxWidth: 430 }}>
              Des vidéos courtes et claires pour maîtriser les inscriptions, les notes, les paiements et bien plus.
              Regarde, applique, et gagne du temps dès aujourd'hui.
            </p>
            <div className="flex items-center gap-2 mt-7 px-4 py-3 rounded-full" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 6px 16px rgba(43,58,46,0.06)" }}>
              <Search size={17} color={C.inkSoft} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un tuto (ex: inscriptions, bulletins...)"
                style={{ border: "none", outline: "none", background: "transparent", width: "100%", fontSize: 14 }}
              />
            </div>
          </div>
          <div className="ett-hero-float">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* categories */}
      <section className="px-6" style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="flex flex-wrap gap-2 mb-6">
          {["Tous", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="ett-chip px-4 py-2 rounded-full text-sm flex items-center gap-2"
              style={{
                background: activeCategory === cat ? C.kaki : C.card,
                color: activeCategory === cat ? "#fff" : C.inkSoft,
                border: `1px solid ${activeCategory === cat ? C.kaki : C.border}`,
              }}
            >
              {cat}
            </button>
          ))}
          {isAdmin && (
            <button
              onClick={() => { setFormError(""); setShowForm(true); }}
              className="px-4 py-2 rounded-full text-sm flex items-center gap-1"
              style={{ background: C.corail, color: "#fff", marginLeft: "auto" }}
            >
              <Plus size={15} /> Ajouter un tuto
            </button>
          )}
        </div>
      </section>

      {/* grid */}
      <section className="px-6 pb-16" style={{ maxWidth: 1100, margin: "0 auto" }}>
        {loading ? (
          <p className="ett-mono" style={{ color: C.inkSoft }}>Chargement des tutos…</p>
        ) : filtered.length === 0 ? (
          <div className="text-center py-14">
            <EmptyStateIllustration />
            <h3 className="ett-display" style={{ fontSize: 20, marginTop: 12 }}>
              {tutorials.length === 0 ? "Aucun tuto pour l'instant" : "Aucun résultat"}
            </h3>
            <p style={{ color: C.inkSoft, fontSize: 14, marginTop: 4 }}>
              {tutorials.length === 0
                ? isAdmin
                  ? "Ajoute ton premier tutoriel avec le bouton ci-dessus."
                  : "Reviens bientôt, les premiers tutoriels arrivent."
                : "Essaie une autre catégorie ou un autre mot-clé."}
            </p>
          </div>
        ) : (
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
            {filtered.map((t, i) => (
              <div
                key={t.id}
                tabIndex={0}
                role="button"
                className="ett-card rounded-2xl overflow-hidden cursor-pointer"
                style={{ background: C.card, border: `1px solid ${C.border}`, animationDelay: `${i * 0.05}s` }}
                onClick={() => setSelected(t)}
              >
                {t.thumbnailUrl ? (
                  <img src={t.thumbnailUrl} alt={t.title} className="w-full h-28 object-cover" />
                ) : (
                  <div className="w-full h-28 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${C.kakiPale}55, ${C.bleuPale}55)` }}>
                    <CategoryGlyph category={t.category} />
                  </div>
                )}
                <div className="p-4">
                  <span className="ett-mono" style={{ fontSize: 11, color: C.bleuDark, textTransform: "uppercase" }}>
                    {t.category}
                  </span>
                  <h4 className="ett-display" style={{ fontSize: 17, marginTop: 4, marginBottom: 4 }}>
                    {t.title}
                  </h4>
                  {t.description && (
                    <p style={{ fontSize: 13, color: C.inkSoft, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {t.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-3">
                    <span className="flex items-center gap-1 text-sm" style={{ color: C.kakiDark }}>
                      <PlayCircle size={16} /> Regarder
                    </span>
                    {t.duration && <span className="ett-mono" style={{ fontSize: 11, color: C.inkSoft }}>{t.duration}</span>}
                    {isAdmin && (
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(t.id); }}
                        style={{ color: C.corail }}
                        aria-label="Supprimer ce tuto"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* player modal */}
      {selected && (
        <div
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ background: "rgba(43,58,46,0.55)", zIndex: 50 }}
          onClick={() => setSelected(null)}
        >
          <div
            className="rounded-2xl overflow-hidden w-full"
            style={{ background: C.card, maxWidth: 640 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
              <span className="ett-display" style={{ fontSize: 17 }}>{selected.title}</span>
              <button onClick={() => setSelected(null)} aria-label="Fermer"><X size={20} /></button>
            </div>
            <div className="p-4">
              {detectPlayer(selected.videoUrl) === "file" ? (
                <video controls style={{ width: "100%", borderRadius: 12 }} src={selected.videoUrl} />
              ) : (
                <iframe
                  src={selected.videoUrl}
                  style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: 12 }}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  title={selected.title}
                />
              )}
              <a
                href={selected.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 mt-3 text-sm"
                style={{ color: C.bleu }}
              >
                <ExternalLink size={14} /> Ouvrir dans un nouvel onglet si la vidéo ne s'affiche pas
              </a>
              {selected.description && <p style={{ marginTop: 10, fontSize: 14, color: C.inkSoft }}>{selected.description}</p>}
            </div>
          </div>
        </div>
      )}

      {/* login modal */}
      {showLogin && (
        <div className="fixed inset-0 flex items-center justify-center p-4" style={{ background: "rgba(43,58,46,0.55)", zIndex: 50 }} onClick={() => setShowLogin(false)}>
          <div className="rounded-2xl p-6 w-full" style={{ background: C.card, maxWidth: 340 }} onClick={(e) => e.stopPropagation()}>
            <h4 className="ett-display" style={{ fontSize: 18, marginBottom: 10 }}>Accès admin</h4>
            <input
              type="password"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Code admin"
              className="w-full px-3 py-2 rounded-lg text-sm"
              style={{ border: `1px solid ${C.border}`, outline: "none" }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
            {loginError && <p style={{ color: C.corail, fontSize: 13, marginTop: 6 }}>{loginError}</p>}
            <button onClick={handleLogin} className="w-full mt-4 py-2 rounded-full text-sm" style={{ background: C.bleu, color: "#fff" }}>
              Se connecter
            </button>
          </div>
        </div>
      )}

      {/* add tutorial form */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center p-4" style={{ background: "rgba(43,58,46,0.55)", zIndex: 50 }} onClick={() => setShowForm(false)}>
          <form
            onSubmit={handleAddTutorial}
            className="rounded-2xl p-6 w-full overflow-y-auto"
            style={{ background: C.card, maxWidth: 480, maxHeight: "85vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="ett-display" style={{ fontSize: 19 }}>Nouveau tutoriel</h4>
              <button type="button" onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>

            <label className="block text-sm mb-1" style={{ color: C.inkSoft }}>Titre *</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg text-sm mb-3"
              style={{ border: `1px solid ${C.border}` }}
              placeholder="Ex: Comment inscrire un nouvel élève"
            />

            <label className="block text-sm mb-1" style={{ color: C.inkSoft }}>Catégorie</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 rounded-lg text-sm mb-3"
              style={{ border: `1px solid ${C.border}` }}
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>

            <label className="block text-sm mb-1" style={{ color: C.inkSoft }}>Lien de la vidéo *</label>
            <input
              value={form.videoUrl}
              onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg text-sm mb-3"
              style={{ border: `1px solid ${C.border}` }}
              placeholder="https://..."
            />

            <label className="block text-sm mb-1" style={{ color: C.inkSoft }}>Image de couverture (optionnel)</label>
            <input
              value={form.thumbnailUrl}
              onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg text-sm mb-3"
              style={{ border: `1px solid ${C.border}` }}
              placeholder="https://..."
            />

            <label className="block text-sm mb-1" style={{ color: C.inkSoft }}>Durée (optionnel)</label>
            <input
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="w-full px-3 py-2 rounded-lg text-sm mb-3"
              style={{ border: `1px solid ${C.border}` }}
              placeholder="Ex: 6 min"
            />

            <label className="block text-sm mb-1" style={{ color: C.inkSoft }}>Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg text-sm mb-4"
              style={{ border: `1px solid ${C.border}`, minHeight: 70 }}
              placeholder="Ce que l'utilisateur va apprendre dans ce tuto"
            />

            {formError && <p style={{ color: C.corail, fontSize: 13, marginBottom: 10 }}>{formError}</p>}
            <button type="submit" disabled={saving} className="w-full py-2 rounded-full text-sm" style={{ background: C.corail, color: "#fff" }}>
              {saving ? "Enregistrement…" : "Publier le tuto"}
            </button>
          </form>
        </div>
      )}

      <footer className="px-6 py-8 text-center ett-mono" style={{ color: C.inkSoft, fontSize: 12, borderTop: `1px solid ${C.border}` }}>
        EduTrack Tuto · La formation continue de ton équipe, en douceur
      </footer>
    </div>
  );
}
