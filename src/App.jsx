import React, { useState, useEffect, useMemo } from "react";
import {
  BookOpen, Play, CheckCircle2, Circle, Clock, Users, ChevronRight,
  ChevronLeft, Award, BarChart3, Search, LayoutGrid, GraduationCap,
  ArrowRight, Lock, X, Flame, Globe2
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  TOKENS                                                             */
/* ------------------------------------------------------------------ */
const C = {
  ink: "#0A1122",        // fond principal
  panel: "#11192E",      // panneaux / cartes
  panelHi: "#182241",    // panneaux survolés
  line: "#242E4A",       // bordures
  gold: "#C9A24B",       // accent signature
  goldSoft: "#3A3220",
  white: "#EEF1F6",
  slate: "#8A93AC",
  slateDim: "#5C6480",
  teal: "#3FB9A0",
  coral: "#E17B62",
};

const FONT_LINK_ID = "maktoum-digi-fonts";

function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_LINK_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_LINK_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap";
    document.head.appendChild(link);
  }, []);
}

const display = { fontFamily: "'Space Grotesk', sans-serif" };
const body = { fontFamily: "'Inter', sans-serif" };
const mono = { fontFamily: "'IBM Plex Mono', monospace" };

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */
const CATEGORIES = [
  "Développement Web",
  "Marketing Digital",
  "Design UI/UX",
  "Data & IA",
  "Cybersécurité",
];

const COURSES = [
  {
    id: "dev-fond",
    title: "Fondamentaux du Développement Web",
    category: "Développement Web",
    level: "Débutant",
    duration: "8 semaines",
    students: 214,
    instructor: "Amadou Ndiaye",
    tagline: "HTML, CSS et JavaScript pour construire vos premiers sites.",
    color: C.gold,
    modules: [
      {
        title: "Les bases du web",
        lessons: [
          { title: "Comment fonctionne le web", min: 12 },
          { title: "Structurer une page en HTML", min: 18 },
          { title: "Mettre en forme avec CSS", min: 20 },
        ],
      },
      {
        title: "Interactivité avec JavaScript",
        lessons: [
          { title: "Variables, fonctions et logique", min: 22 },
          { title: "Manipuler le DOM", min: 25 },
          { title: "Gérer les événements utilisateur", min: 19 },
        ],
      },
      {
        title: "Projet final",
        lessons: [
          { title: "Construire un portfolio responsive", min: 30 },
          { title: "Mettre son site en ligne", min: 15 },
        ],
      },
    ],
  },
  {
    id: "dev-react",
    title: "React & Applications Modernes",
    category: "Développement Web",
    level: "Intermédiaire",
    duration: "6 semaines",
    students: 132,
    instructor: "Fatou Diop",
    tagline: "Créez des interfaces dynamiques avec React et les API.",
    color: C.gold,
    modules: [
      {
        title: "Composants et état",
        lessons: [
          { title: "Penser en composants", min: 16 },
          { title: "useState et les props", min: 21 },
          { title: "Le cycle de rendu", min: 14 },
        ],
      },
      {
        title: "Connecter une API",
        lessons: [
          { title: "Requêtes fetch et useEffect", min: 23 },
          { title: "Gérer le chargement et les erreurs", min: 17 },
        ],
      },
      {
        title: "Déploiement",
        lessons: [
          { title: "Optimiser pour la production", min: 15 },
          { title: "Déployer son application", min: 12 },
        ],
      },
    ],
  },
  {
    id: "mkt-strat",
    title: "Stratégie Marketing Digital",
    category: "Marketing Digital",
    level: "Débutant",
    duration: "4 semaines",
    students: 301,
    instructor: "Cheikh Sarr",
    tagline: "Bâtissez une présence en ligne qui convertit.",
    color: C.coral,
    modules: [
      {
        title: "Comprendre son audience",
        lessons: [
          { title: "Définir ses personas", min: 14 },
          { title: "Cartographier le parcours client", min: 16 },
        ],
      },
      {
        title: "Canaux et contenus",
        lessons: [
          { title: "SEO : les fondamentaux", min: 20 },
          { title: "Email marketing efficace", min: 18 },
          { title: "Publicité en ligne (SEA)", min: 19 },
        ],
      },
      {
        title: "Mesurer la performance",
        lessons: [{ title: "Lire un tableau de bord analytics", min: 17 }],
      },
    ],
  },
  {
    id: "mkt-social",
    title: "Community Management & Réseaux Sociaux",
    category: "Marketing Digital",
    level: "Débutant",
    duration: "3 semaines",
    students: 258,
    instructor: "Aïssatou Ba",
    tagline: "Gérez et animez une communauté engagée.",
    color: C.coral,
    modules: [
      {
        title: "Construire sa ligne éditoriale",
        lessons: [
          { title: "Choisir ses plateformes", min: 13 },
          { title: "Créer un calendrier de contenu", min: 15 },
        ],
      },
      {
        title: "Animer et modérer",
        lessons: [
          { title: "Rédiger pour chaque réseau", min: 18 },
          { title: "Gérer les commentaires et crises", min: 16 },
        ],
      },
    ],
  },
  {
    id: "design-uiux",
    title: "UI/UX Design avec Figma",
    category: "Design UI/UX",
    level: "Débutant",
    duration: "5 semaines",
    students: 176,
    instructor: "Mariam Koné",
    tagline: "De la recherche utilisateur au prototype interactif.",
    color: C.teal,
    modules: [
      {
        title: "Recherche & wireframes",
        lessons: [
          { title: "Comprendre les besoins utilisateurs", min: 15 },
          { title: "Esquisser des wireframes", min: 20 },
        ],
      },
      {
        title: "Design visuel",
        lessons: [
          { title: "Systèmes de couleurs et typographie", min: 18 },
          { title: "Composants et design system", min: 22 },
        ],
      },
      {
        title: "Prototypage",
        lessons: [
          { title: "Créer un prototype cliquable", min: 19 },
          { title: "Tester avec des utilisateurs", min: 14 },
        ],
      },
    ],
  },
  {
    id: "data-intro",
    title: "Introduction à la Data Science",
    category: "Data & IA",
    level: "Intermédiaire",
    duration: "8 semaines",
    students: 98,
    instructor: "Ibrahima Fall",
    tagline: "Analysez des données et construisez vos premiers modèles.",
    color: C.gold,
    modules: [
      {
        title: "Manipuler les données",
        lessons: [
          { title: "Python pour la data", min: 24 },
          { title: "Nettoyer un jeu de données", min: 21 },
        ],
      },
      {
        title: "Visualisation",
        lessons: [{ title: "Créer des graphiques parlants", min: 18 }],
      },
      {
        title: "Machine Learning",
        lessons: [
          { title: "Les bases de l'apprentissage supervisé", min: 26 },
          { title: "Entraîner un premier modèle", min: 28 },
        ],
      },
    ],
  },
  {
    id: "cyber-fond",
    title: "Cybersécurité : Les Fondamentaux",
    category: "Cybersécurité",
    level: "Débutant",
    duration: "4 semaines",
    students: 143,
    instructor: "Ousmane Diallo",
    tagline: "Protégez systèmes et données contre les menaces courantes.",
    color: C.slate,
    modules: [
      {
        title: "Panorama des menaces",
        lessons: [
          { title: "Comprendre les cyberattaques courantes", min: 17 },
          { title: "Ingénierie sociale et phishing", min: 15 },
        ],
      },
      {
        title: "Se protéger",
        lessons: [
          { title: "Mots de passe et authentification", min: 13 },
          { title: "Sécuriser un réseau domestique", min: 16 },
        ],
      },
    ],
  },
];

function totalLessons(course) {
  return course.modules.reduce((s, m) => s + m.lessons.length, 0);
}
function totalMinutes(course) {
  return course.modules.reduce(
    (s, m) => s + m.lessons.reduce((s2, l) => s2 + l.min, 0),
    0
  );
}

/* ------------------------------------------------------------------ */
/*  SMALL UI PIECES                                                    */
/* ------------------------------------------------------------------ */
function ProgressRing({ pct, size = 56, stroke = 5, color = C.gold, label }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={C.line} strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div
        style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center",
          justifyContent: "center", ...mono, fontSize: size < 50 ? 11 : 13, color: C.white,
        }}
      >
        {label ?? `${pct}%`}
      </div>
    </div>
  );
}

function Pill({ children, color = C.gold, tone = "soft" }) {
  return (
    <span
      style={{
        ...mono,
        fontSize: 11,
        letterSpacing: "0.04em",
        padding: "4px 10px",
        borderRadius: 999,
        color: tone === "soft" ? color : C.ink,
        background: tone === "soft" ? "transparent" : color,
        border: `1px solid ${tone === "soft" ? color + "55" : color}`,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

function TopBar({ view, setView, query, setQuery }) {
  return (
    <div
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "18px 32px", borderBottom: `1px solid ${C.line}`, background: C.ink,
        position: "sticky", top: 0, zIndex: 20, gap: 20,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
           onClick={() => setView({ name: "catalog" })}>
        <div style={{
          width: 34, height: 34, borderRadius: 8, background: C.gold,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Globe2 size={18} color={C.ink} />
        </div>
        <div style={{ ...display, fontWeight: 700, fontSize: 17, color: C.white, letterSpacing: "0.01em" }}>
          MAKTOUM <span style={{ color: C.gold }}>DIGI</span>
        </div>
      </div>

      {view.name === "catalog" && (
        <div style={{
          flex: 1, maxWidth: 420, display: "flex", alignItems: "center", gap: 8,
          background: C.panel, border: `1px solid ${C.line}`, borderRadius: 10, padding: "8px 12px",
        }}>
          <Search size={15} color={C.slateDim} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un cours…"
            style={{
              ...body, background: "transparent", border: "none", outline: "none",
              color: C.white, fontSize: 13.5, width: "100%",
            }}
          />
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <button
          onClick={() => setView({ name: "catalog" })}
          style={navBtnStyle(view.name === "catalog")}
        >
          <LayoutGrid size={14} /> Catalogue
        </button>
        <button
          onClick={() => setView({ name: "dashboard" })}
          style={navBtnStyle(view.name === "dashboard")}
        >
          <BarChart3 size={14} /> Mon tableau de bord
        </button>
      </div>
    </div>
  );
}

function navBtnStyle(active) {
  return {
    ...body,
    display: "flex", alignItems: "center", gap: 6,
    fontSize: 13, fontWeight: 500, color: active ? C.ink : C.slate,
    background: active ? C.gold : "transparent",
    border: `1px solid ${active ? C.gold : C.line}`,
    borderRadius: 8, padding: "8px 14px", cursor: "pointer",
  };
}

/* ------------------------------------------------------------------ */
/*  CATALOG                                                             */
/* ------------------------------------------------------------------ */
function Catalog({ enrollments, query, setView }) {
  const [cat, setCat] = useState("Tous");

  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      const matchCat = cat === "Tous" || c.category === cat;
      const matchQuery =
        !query ||
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [cat, query]);

  const enrolledCount = Object.keys(enrollments).length;

  return (
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 32px 80px" }}>
      {/* HERO */}
      <div style={{
        position: "relative", overflow: "hidden", borderRadius: 20,
        border: `1px solid ${C.line}`, background: `linear-gradient(135deg, ${C.panel} 0%, ${C.ink} 100%)`,
        padding: "48px 40px", marginBottom: 48,
      }}>
        <svg style={{ position: "absolute", right: -40, top: -40, opacity: 0.5 }} width="360" height="360" viewBox="0 0 360 360">
          <circle cx="180" cy="180" r="150" fill="none" stroke={C.gold} strokeOpacity="0.15" strokeWidth="1" />
          <circle cx="180" cy="180" r="110" fill="none" stroke={C.gold} strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="180" cy="180" r="70" fill="none" stroke={C.gold} strokeOpacity="0.25" strokeWidth="1" />
        </svg>
        <div style={{ position: "relative", maxWidth: 560 }}>
          <Pill color={C.gold}>Académie du numérique</Pill>
          <h1 style={{ ...display, fontSize: 40, color: C.white, margin: "18px 0 12px", lineHeight: 1.15, fontWeight: 700 }}>
            Apprenez les métiers du numérique, à votre rythme.
          </h1>
          <p style={{ ...body, color: C.slate, fontSize: 15.5, lineHeight: 1.6, marginBottom: 26 }}>
            {COURSES.length} cours, {CATEGORIES.length} domaines, encadrés par des formateurs praticiens.
            Développement, marketing, design, data et cybersécurité.
          </p>
          <div style={{ display: "flex", gap: 28 }}>
            <Stat value={COURSES.length} label="Cours disponibles" />
            <Stat value={COURSES.reduce((s, c) => s + c.students, 0).toLocaleString("fr-FR")} label="Étudiants inscrits" />
            <Stat value={enrolledCount} label="Vos inscriptions" accent />
          </div>
        </div>
      </div>

      {/* CATEGORY FILTERS */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
        {["Tous", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            style={{
              ...body, fontSize: 12.5, fontWeight: 500, padding: "8px 14px", borderRadius: 999,
              border: `1px solid ${cat === c ? C.gold : C.line}`,
              background: cat === c ? C.goldSoft : "transparent",
              color: cat === c ? C.gold : C.slate, cursor: "pointer",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* COURSE GRID */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 20 }}>
        {filtered.map((course) => {
          const enrolled = enrollments[course.id];
          const pct = enrolled
            ? Math.round((enrolled.size / totalLessons(course)) * 100)
            : 0;
          return (
            <div
              key={course.id}
              onClick={() => setView({ name: "course", courseId: course.id })}
              style={{
                background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
                padding: 22, cursor: "pointer", display: "flex", flexDirection: "column", gap: 14,
                transition: "border-color 0.15s, transform 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = course.color)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = C.line)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <Pill color={course.color}>{course.category}</Pill>
                {enrolled && <ProgressRing pct={pct} size={40} stroke={4} color={course.color} />}
              </div>
              <div>
                <div style={{ ...display, fontSize: 17.5, fontWeight: 600, color: C.white, marginBottom: 6, lineHeight: 1.3 }}>
                  {course.title}
                </div>
                <div style={{ ...body, fontSize: 13, color: C.slate, lineHeight: 1.5 }}>{course.tagline}</div>
              </div>
              <div style={{ display: "flex", gap: 14, ...mono, fontSize: 11.5, color: C.slateDim, marginTop: "auto" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Clock size={12} />{course.duration}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Users size={12} />{course.students}</span>
                <span>{course.level}</span>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ ...body, color: C.slateDim, padding: "40px 0", gridColumn: "1/-1", textAlign: "center" }}>
            Aucun cours ne correspond à votre recherche.
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ value, label, accent }) {
  return (
    <div>
      <div style={{ ...display, fontSize: 26, fontWeight: 700, color: accent ? C.gold : C.white }}>{value}</div>
      <div style={{ ...body, fontSize: 11.5, color: C.slateDim, marginTop: 2 }}>{label}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  COURSE DETAIL                                                       */
/* ------------------------------------------------------------------ */
function CourseDetail({ course, enrollments, enroll, setView }) {
  const enrolled = enrollments[course.id];
  const lessonsCount = totalLessons(course);
  const minutes = totalMinutes(course);
  const done = enrolled ? enrolled.size : 0;
  const pct = enrolled ? Math.round((done / lessonsCount) * 100) : 0;

  let runningIndex = 0;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 32px 80px" }}>
      <button onClick={() => setView({ name: "catalog" })} style={backBtnStyle}>
        <ChevronLeft size={14} /> Catalogue
      </button>

      <Pill color={course.color}>{course.category}</Pill>
      <h1 style={{ ...display, fontSize: 32, color: C.white, margin: "16px 0 8px", fontWeight: 700 }}>{course.title}</h1>
      <p style={{ ...body, color: C.slate, fontSize: 15, marginBottom: 22, lineHeight: 1.6, maxWidth: 620 }}>{course.tagline}</p>

      <div style={{ display: "flex", gap: 22, ...mono, fontSize: 12, color: C.slateDim, marginBottom: 28, flexWrap: "wrap" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Clock size={13} />{course.duration} · {minutes} min</span>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Users size={13} />{course.students} étudiants</span>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Award size={13} />{course.level}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}><GraduationCap size={13} />{course.instructor}</span>
      </div>

      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20,
        background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, padding: "18px 22px", marginBottom: 36,
      }}>
        {enrolled ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <ProgressRing pct={pct} color={course.color} />
              <div>
                <div style={{ ...body, color: C.white, fontSize: 14, fontWeight: 600 }}>{done} / {lessonsCount} leçons terminées</div>
                <div style={{ ...body, color: C.slateDim, fontSize: 12.5 }}>Vous êtes inscrit(e) à ce cours</div>
              </div>
            </div>
            <button
              onClick={() => {
                const firstUnfinished = flatLessons(course).find((l) => !enrolled.has(l.key));
                setView({ name: "lesson", courseId: course.id, lessonKey: (firstUnfinished || flatLessons(course)[0]).key });
              }}
              style={primaryBtnStyle(course.color)}
            >
              Continuer <ArrowRight size={14} />
            </button>
          </>
        ) : (
          <>
            <div style={{ ...body, color: C.slate, fontSize: 13.5 }}>
              {lessonsCount} leçons · certificat à la fin du parcours
            </div>
            <button onClick={() => enroll(course.id)} style={primaryBtnStyle(course.color)}>
              S'inscrire au cours <ArrowRight size={14} />
            </button>
          </>
        )}
      </div>

      <div style={{ ...display, fontSize: 18, fontWeight: 600, color: C.white, marginBottom: 16 }}>Programme du cours</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {course.modules.map((mod, mi) => (
          <div key={mi} style={{ border: `1px solid ${C.line}`, borderRadius: 14, overflow: "hidden" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", background: C.panel,
            }}>
              <div style={{
                ...mono, fontSize: 12, color: course.color, border: `1px solid ${course.color}55`,
                borderRadius: 999, width: 26, height: 26, display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                {String(mi + 1).padStart(2, "0")}
              </div>
              <div style={{ ...body, color: C.white, fontWeight: 600, fontSize: 14.5 }}>{mod.title}</div>
            </div>
            <div>
              {mod.lessons.map((lesson, li) => {
                const key = `${mi}-${li}`;
                const isDone = enrolled && enrolled.has(key);
                runningIndex++;
                return (
                  <div
                    key={li}
                    onClick={() => enrolled && setView({ name: "lesson", courseId: course.id, lessonKey: key })}
                    style={{
                      display: "flex", alignItems: "center", gap: 12, padding: "12px 18px 12px 22px",
                      borderTop: `1px solid ${C.line}`, cursor: enrolled ? "pointer" : "default",
                      background: C.ink,
                    }}
                  >
                    {isDone ? (
                      <CheckCircle2 size={16} color={C.teal} />
                    ) : enrolled ? (
                      <Circle size={16} color={C.slateDim} />
                    ) : (
                      <Lock size={13} color={C.slateDim} />
                    )}
                    <span style={{ ...body, fontSize: 13.5, color: isDone ? C.slate : C.white, flex: 1, textDecoration: isDone ? "line-through" : "none" }}>
                      {lesson.title}
                    </span>
                    <span style={{ ...mono, fontSize: 11, color: C.slateDim }}>{lesson.min} min</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function flatLessons(course) {
  const arr = [];
  course.modules.forEach((mod, mi) => {
    mod.lessons.forEach((lesson, li) => {
      arr.push({ key: `${mi}-${li}`, mi, li, title: lesson.title, min: lesson.min, moduleTitle: mod.title });
    });
  });
  return arr;
}

const backBtnStyle = {
  ...body, display: "flex", alignItems: "center", gap: 4, fontSize: 12.5, color: C.slate,
  background: "transparent", border: "none", cursor: "pointer", marginBottom: 20, padding: 0,
};

function primaryBtnStyle(color) {
  return {
    ...body, display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600,
    color: C.ink, background: color, border: "none", borderRadius: 10, padding: "12px 20px",
    cursor: "pointer", whiteSpace: "nowrap",
  };
}

/* ------------------------------------------------------------------ */
/*  LESSON PLAYER                                                       */
/* ------------------------------------------------------------------ */
function LessonPlayer({ course, lessonKey, enrollments, toggleLesson, setView }) {
  const lessons = flatLessons(course);
  const current = lessons.find((l) => l.key === lessonKey) || lessons[0];
  const enrolled = enrollments[course.id] || new Set();
  const isDone = enrolled.has(current.key);
  const idx = lessons.findIndex((l) => l.key === current.key);
  const next = lessons[idx + 1];
  const prev = lessons[idx - 1];

  return (
    <div style={{ display: "flex", maxWidth: 1120, margin: "0 auto" }}>
      {/* main */}
      <div style={{ flex: 1, padding: "36px 40px 80px", minWidth: 0 }}>
        <button onClick={() => setView({ name: "course", courseId: course.id })} style={backBtnStyle}>
          <ChevronLeft size={14} /> {course.title}
        </button>

        <div style={{ ...mono, fontSize: 11.5, color: course.color, marginBottom: 6, textTransform: "uppercase" }}>
          {current.moduleTitle}
        </div>
        <h1 style={{ ...display, fontSize: 26, color: C.white, fontWeight: 700, marginBottom: 20 }}>{current.title}</h1>

        <div style={{
          background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16, aspectRatio: "16/9",
          display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, position: "relative",
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", background: course.color,
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          }}>
            <Play size={24} color={C.ink} fill={C.ink} style={{ marginLeft: 3 }} />
          </div>
          <div style={{ position: "absolute", bottom: 14, left: 18, ...mono, fontSize: 11, color: C.slateDim }}>
            {current.min} min · vidéo de démonstration
          </div>
        </div>

        <p style={{ ...body, color: C.slate, fontSize: 14, lineHeight: 1.7, marginBottom: 28, maxWidth: 640 }}>
          Dans cette leçon, vous suivez la vidéo du formateur {course.instructor}, puis vous appliquez
          la notion sur un exercice guidé avant de passer à la suite du module « {current.moduleTitle} ».
        </p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => toggleLesson(course.id, current.key)}
            style={{
              ...body, display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600,
              color: isDone ? C.teal : C.ink, background: isDone ? "transparent" : course.color,
              border: `1px solid ${isDone ? C.teal : course.color}`, borderRadius: 10, padding: "12px 18px", cursor: "pointer",
            }}
          >
            <CheckCircle2 size={15} /> {isDone ? "Leçon terminée" : "Marquer comme terminée"}
          </button>
          {next && (
            <button
              onClick={() => setView({ name: "lesson", courseId: course.id, lessonKey: next.key })}
              style={{ ...primaryBtnStyle("transparent"), color: C.white, border: `1px solid ${C.line}` }}
            >
              Leçon suivante <ArrowRight size={14} />
            </button>
          )}
          {prev && (
            <button
              onClick={() => setView({ name: "lesson", courseId: course.id, lessonKey: prev.key })}
              style={{ ...body, fontSize: 13.5, color: C.slate, background: "transparent", border: "none", cursor: "pointer", padding: "12px 6px" }}
            >
              <ChevronLeft size={13} style={{ display: "inline", marginRight: 2 }} /> Précédent
            </button>
          )}
        </div>
      </div>

      {/* sidebar */}
      <div style={{ width: 300, borderLeft: `1px solid ${C.line}`, padding: "36px 22px 40px", flexShrink: 0 }}>
        <div style={{ ...body, fontSize: 12.5, color: C.slateDim, marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.03em" }}>
          Contenu du cours
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {lessons.map((l) => {
            const done = enrolled.has(l.key);
            const active = l.key === current.key;
            return (
              <div
                key={l.key}
                onClick={() => setView({ name: "lesson", courseId: course.id, lessonKey: l.key })}
                style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8,
                  cursor: "pointer", background: active ? C.panel : "transparent",
                }}
              >
                {done ? <CheckCircle2 size={14} color={C.teal} /> : <Circle size={14} color={C.slateDim} />}
                <span style={{ ...body, fontSize: 12.5, color: active ? C.white : C.slate, lineHeight: 1.4 }}>{l.title}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  DASHBOARD                                                           */
/* ------------------------------------------------------------------ */
function Dashboard({ enrollments, setView }) {
  const enrolledCourses = COURSES.filter((c) => enrollments[c.id]);
  const totalDone = Object.values(enrollments).reduce((s, set) => s + set.size, 0);
  const totalAll = enrolledCourses.reduce((s, c) => s + totalLessons(c), 0);
  const completed = enrolledCourses.filter((c) => enrollments[c.id].size === totalLessons(c));

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "44px 32px 80px" }}>
      <h1 style={{ ...display, fontSize: 28, color: C.white, fontWeight: 700, marginBottom: 6 }}>Mon tableau de bord</h1>
      <p style={{ ...body, color: C.slate, fontSize: 14, marginBottom: 32 }}>Suivez votre progression sur MAKTOUM DIGI.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: 14, marginBottom: 40 }}>
        <MiniStat icon={<BookOpen size={16} color={C.gold} />} value={enrolledCourses.length} label="Cours suivis" />
        <MiniStat icon={<CheckCircle2 size={16} color={C.teal} />} value={totalDone} label="Leçons terminées" />
        <MiniStat icon={<Award size={16} color={C.coral} />} value={completed.length} label="Cours complétés" />
        <MiniStat icon={<Flame size={16} color={C.gold} />} value={totalAll ? `${Math.round((totalDone / totalAll) * 100)}%` : "0%"} label="Progression globale" />
      </div>

      {enrolledCourses.length === 0 ? (
        <div style={{
          border: `1px dashed ${C.line}`, borderRadius: 16, padding: "50px 30px", textAlign: "center",
        }}>
          <div style={{ ...body, color: C.slate, fontSize: 14, marginBottom: 16 }}>
            Vous n'êtes inscrit(e) à aucun cours pour le moment.
          </div>
          <button onClick={() => setView({ name: "catalog" })} style={primaryBtnStyle(C.gold)}>
            Parcourir le catalogue <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {enrolledCourses.map((course) => {
            const done = enrollments[course.id].size;
            const total = totalLessons(course);
            const pct = Math.round((done / total) * 100);
            return (
              <div
                key={course.id}
                onClick={() => setView({ name: "course", courseId: course.id })}
                style={{
                  display: "flex", alignItems: "center", gap: 18, background: C.panel,
                  border: `1px solid ${C.line}`, borderRadius: 14, padding: "16px 20px", cursor: "pointer",
                }}
              >
                <ProgressRing pct={pct} color={course.color} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ ...body, fontWeight: 600, color: C.white, fontSize: 14.5, marginBottom: 3 }}>{course.title}</div>
                  <div style={{ ...body, fontSize: 12, color: C.slateDim }}>{done} / {total} leçons · {course.category}</div>
                </div>
                {pct === 100 ? <Pill color={C.teal} tone="solid">Certifié</Pill> : <ChevronRight size={16} color={C.slateDim} />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MiniStat({ icon, value, label }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, padding: "16px 18px" }}>
      <div style={{ marginBottom: 10 }}>{icon}</div>
      <div style={{ ...display, fontSize: 22, fontWeight: 700, color: C.white }}>{value}</div>
      <div style={{ ...body, fontSize: 11.5, color: C.slateDim, marginTop: 2 }}>{label}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ROOT                                                                */
/* ------------------------------------------------------------------ */
export default function MaktoumDigi() {
  useFonts();
  const [view, setView] = useState({ name: "catalog" });
  const [query, setQuery] = useState("");
  const [enrollments, setEnrollments] = useState({
    "dev-fond": new Set(["0-0", "0-1"]),
  });
  const [toast, setToast] = useState(null);

  const enroll = (courseId) => {
    setEnrollments((prev) => ({ ...prev, [courseId]: prev[courseId] || new Set() }));
    setToast("Inscription confirmée");
    setTimeout(() => setToast(null), 2200);
  };

  const toggleLesson = (courseId, lessonKey) => {
    setEnrollments((prev) => {
      const set = new Set(prev[courseId] || []);
      set.has(lessonKey) ? set.delete(lessonKey) : set.add(lessonKey);
      return { ...prev, [courseId]: set };
    });
  };

  const activeCourse =
    view.courseId ? COURSES.find((c) => c.id === view.courseId) : null;

  return (
    <div style={{ ...body, background: C.ink, minHeight: "100vh", width: "100%" }}>
      <TopBar view={view} setView={setView} query={query} setQuery={setQuery} />

      {view.name === "catalog" && (
        <Catalog enrollments={enrollments} query={query} setView={setView} />
      )}
      {view.name === "course" && activeCourse && (
        <CourseDetail course={activeCourse} enrollments={enrollments} enroll={enroll} setView={setView} />
      )}
      {view.name === "lesson" && activeCourse && (
        <LessonPlayer
          course={activeCourse}
          lessonKey={view.lessonKey}
          enrollments={enrollments}
          toggleLesson={toggleLesson}
          setView={setView}
        />
      )}
      {view.name === "dashboard" && (
        <Dashboard enrollments={enrollments} setView={setView} />
      )}

      {toast && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          background: C.panelHi, border: `1px solid ${C.gold}`, color: C.white,
          padding: "12px 20px", borderRadius: 10, display: "flex", alignItems: "center", gap: 8,
          ...body, fontSize: 13, zIndex: 50,
        }}>
          <CheckCircle2 size={15} color={C.gold} /> {toast}
        </div>
      )}
    </div>
  );
}
