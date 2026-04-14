import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
  useRef,
} from "react";

const TEACHER = {
  phone: "9876543210",
  password: "teacher123",
  name: "Ms. Priya Sharma",
  subject: "Mathematics & Physics",
  initials: "PS",
  department: "Science Faculty",
};
const ONGOING = [
  {
    id: 1,
    name: "Mathematics",
    grade: "Grade 10A",
    time: "10:00 – 11:30 AM",
    room: "Room 204",
    studentCount: 10,
    accentColor: "#E8621A",
    icon: "📐",
    startedAt: Date.now() - 18 * 60000,
  },
  {
    id: 2,
    name: "Physics",
    grade: "Grade 11B",
    time: "11:45 AM – 1:15 PM",
    room: "Lab 3",
    studentCount: 10,
    accentColor: "#7C3AED",
    icon: "⚡",
    startedAt: Date.now() - 5 * 60000,
  },
];
const INIT_UPCOMING = [
  {
    id: 3,
    name: "Mathematics",
    grade: "Grade 10B",
    date: "Apr 7, 2026",
    rawDate: "2026-04-07",
    time: "09:00",
    status: "scheduled",
    icon: "📐",
  },
  {
    id: 4,
    name: "Chemistry",
    grade: "Grade 12A",
    date: "Apr 7, 2026",
    rawDate: "2026-04-07",
    time: "14:00",
    status: "missed",
    icon: "🧪",
  },
  {
    id: 5,
    name: "Physics",
    grade: "Grade 10A",
    date: "Apr 8, 2026",
    rawDate: "2026-04-08",
    time: "10:00",
    status: "scheduled",
    icon: "⚡",
  },
  {
    id: 6,
    name: "Mathematics",
    grade: "Grade 11A",
    date: "Apr 9, 2026",
    rawDate: "2026-04-09",
    time: "11:00",
    status: "scheduled",
    icon: "📐",
  },
  {
    id: 7,
    name: "Biology",
    grade: "Grade 9B",
    date: "Apr 10, 2026",
    rawDate: "2026-04-10",
    time: "09:30",
    status: "missed",
    icon: "🌿",
  },
  {
    id: 8,
    name: "Chemistry",
    grade: "Grade 11B",
    date: "Apr 11, 2026",
    rawDate: "2026-04-11",
    time: "14:30",
    status: "scheduled",
    icon: "🧪",
  },
];
const STUDENTS = [
  {
    id: 1,
    name: "Arjun Mehta",
    roll: "01",
    initials: "AM",
    total: 20,
    attended: 18,
  },
  {
    id: 2,
    name: "Priya Nair",
    roll: "02",
    initials: "PN",
    total: 20,
    attended: 20,
  },
  {
    id: 3,
    name: "Rohan Gupta",
    roll: "03",
    initials: "RG",
    total: 20,
    attended: 15,
  },
  {
    id: 4,
    name: "Sneha Iyer",
    roll: "04",
    initials: "SI",
    total: 20,
    attended: 19,
  },
  {
    id: 5,
    name: "Karthik Kumar",
    roll: "05",
    initials: "KK",
    total: 20,
    attended: 12,
  },
  {
    id: 6,
    name: "Ananya Singh",
    roll: "06",
    initials: "AS",
    total: 20,
    attended: 20,
  },
  {
    id: 7,
    name: "Vikram Rao",
    roll: "07",
    initials: "VR",
    total: 20,
    attended: 17,
  },
  {
    id: 8,
    name: "Meera Patel",
    roll: "08",
    initials: "MP",
    total: 20,
    attended: 16,
  },
  {
    id: 9,
    name: "Aditya Joshi",
    roll: "09",
    initials: "AJ",
    total: 20,
    attended: 14,
  },
  {
    id: 10,
    name: "Divya Reddy",
    roll: "10",
    initials: "DR",
    total: 20,
    attended: 20,
  },
];
const INIT_NOTIFS = [
  {
    id: 1,
    text: "Karthik Kumar attendance below 60%",
    type: "alert",
    time: "10 min ago",
    read: false,
  },
  {
    id: 2,
    text: "Chemistry class rescheduled confirmed",
    type: "info",
    time: "1 hr ago",
    read: false,
  },
  {
    id: 3,
    text: "Grade 10A attendance saved",
    type: "success",
    time: "2 hrs ago",
    read: false,
  },
  {
    id: 4,
    text: "New student added to Physics 11B",
    type: "info",
    time: "Yesterday",
    read: true,
  },
];
const PALETTE = [
  "#D4622A",
  "#B45309",
  "#16A34A",
  "#0891B2",
  "#7C3AED",
  "#DB2777",
  "#EA580C",
  "#065F46",
  "#1D4ED8",
  "#9D174D",
];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const ToastCtx = createContext(null);
const useToast = () => useContext(ToastCtx);

function useRipple() {
  const ref = useRef(null);
  const trigger = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const d = Math.max(el.clientWidth, el.clientHeight) * 2;
    const s = document.createElement("span");
    s.className = "ripple-wave";
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    el.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  }, []);
  return [ref, trigger];
}
function useCounter(target, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      start = Math.min(start + step, target);
      setVal(Math.floor(start));
      if (start >= target) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
}
function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}
function useElapsed(startedAt) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const tick = () => setElapsed(Math.floor((Date.now() - startedAt) / 60000));
    tick();
    const t = setInterval(tick, 60000);
    return () => clearInterval(t);
  }, [startedAt]);
  return elapsed;
}

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [teacher, setTeacher] = useState(null);
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((msg, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 4500);
  }, []);
  return (
    <ToastCtx.Provider value={addToast}>
      <style>{CSS}</style>
      <div className="app-root">
        {!authed ? (
          <LoginPage
            onLogin={(t) => {
              setTeacher(t);
              setAuthed(true);
              addToast(`Welcome back, ${t.name}! 👋`);
            }}
          />
        ) : (
          <Dashboard
            teacher={teacher}
            onLogout={() => {
              setAuthed(false);
              setTeacher(null);
            }}
          />
        )}
        <ToastStack toasts={toasts} />
      </div>
    </ToastCtx.Provider>
  );
}

function LoginPage({ onLogin }) {
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [errs, setErrs] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [btnRef, ripple] = useRipple();
  const toast = useToast();

  const validate = () => {
    const e = {};
    if (!phone) e.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(phone))
      e.phone = "Enter valid 10-digit mobile number";
    if (!pass) e.pass = "Password is required";
    else if (pass.length < 6) e.pass = "Min 6 characters required";
    return e;
  };
  const submit = async (e) => {
    ripple(e);
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrs(errs);
      return;
    }
    setErrs({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    if (phone === TEACHER.phone && pass === TEACHER.password) onLogin(TEACHER);
    else toast("Invalid credentials. Use demo credentials.", "error");
    setLoading(false);
  };

  return (
    <div className="login-root">
      <div className="login-left">
        <div className="login-orbs">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`orb orb-${i + 1}`} />
          ))}
        </div>
        <div className="login-left-inner">
          <div className="login-brand">
            <span className="brand-gem">✦</span>
            <span className="brand-text">EduFlow</span>
          </div>
          <div className="login-hero-text">
            <div className="lh-label">NEXT-GEN LMS</div>
            <h1 className="lh-title">
              Empowering
              <br />
              <em>educators.</em>
              <br />
              Inspiring<em> learners.</em>
            </h1>
          </div>
          <div className="login-features">
            {[
              ["🎯", "Smart Attendance"],
              ["📊", "Live Analytics"],
              ["🤖", "AI Insights"],
              ["📅", "Auto Scheduling"],
            ].map(([icon, label]) => (
              <div key={label} className="lf-chip">
                <span>{icon}</span>
                {label}
              </div>
            ))}
          </div>
          <div className="login-stats-row">
            {[
              ["2,400+", "Students"],
              ["180+", "Classes"],
              ["98%", "Satisfaction"],
            ].map(([n, l]) => (
              <div key={l} className="lst">
                <div className="lst-n">{n}</div>
                <div className="lst-l">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="lc-brand">
            <span className="brand-gem sm">✦</span>
            <span className="brand-text sm">EduFlow</span>
          </div>
          <h2 className="lc-title">Teacher Portal</h2>
          <p className="lc-sub">
            Sign in to manage your classes &amp; students
          </p>
          <div className="demo-pill">
            <span className="dp-dot" />
            <span>
              <strong>Demo:</strong> 9876543210 &nbsp;/&nbsp; teacher123
            </span>
          </div>
          <Field label="Phone Number" icon="📱" error={errs.phone}>
            <input
              className="finput"
              type="tel"
              placeholder="10-digit mobile number"
              value={phone}
              maxLength={10}
              onChange={(e) => {
                setPhone(e.target.value.replace(/\D/g, ""));
                setErrs((p) => ({ ...p, phone: "" }));
              }}
              onKeyDown={(e) => e.key === "Enter" && submit(e)}
            />
          </Field>
          <Field
            label="Password"
            icon="🔒"
            error={errs.pass}
            suffix={
              <button
                className="eye-btn"
                onClick={() => setShowPass(!showPass)}
                type="button"
              >
                {showPass ? "🙈" : "👁"}
              </button>
            }
          >
            <input
              className="finput"
              type={showPass ? "text" : "password"}
              placeholder="Your password"
              value={pass}
              onChange={(e) => {
                setPass(e.target.value);
                setErrs((p) => ({ ...p, pass: "" }));
              }}
              onKeyDown={(e) => e.key === "Enter" && submit(e)}
            />
          </Field>
          <RippleBtn
            ref={btnRef}
            className={`login-btn${loading ? " loading" : ""}`}
            onClick={submit}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spin" />
                <span>Authenticating…</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <span className="btn-arrow">→</span>
              </>
            )}
          </RippleBtn>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ teacher, onLogout }) {
  const [section, setSection] = useState("dashboard");
  const [sbOpen, setSbOpen] = useState(true);
  const [activeClass, setActiveClass] = useState(null);
  const [search, setSearch] = useState("");
  const [upcoming, setUpcoming] = useState(INIT_UPCOMING);
  const [reschedTarget, setReschedTarget] = useState(null);
  const [notifs, setNotifs] = useState(INIT_NOTIFS);
  const [showNotifs, setShowNotifs] = useState(false);
  const [aiPanel, setAiPanel] = useState(false);
  const toast = useToast();

  const onNav = (s) => {
    setSection(s);
    setSearch("");
  };
  const unread = notifs.filter((n) => !n.read).length;

  const handleReschedule = (cls, newDate, newTime) => {
    const d = new Date(newDate);
    const fmt = d.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
    const [h, m] = newTime.split(":");
    const hr = parseInt(h);
    const period = hr >= 12 ? "PM" : "AM";
    const hr12 = hr > 12 ? hr - 12 : hr === 0 ? 12 : hr;
    const timeFmt = `${hr12}:${m} ${period}`;
    setUpcoming((prev) =>
      prev.map((c) =>
        c.id === cls.id
          ? {
              ...c,
              date: fmt,
              rawDate: newDate,
              time: newTime,
              status: "scheduled",
              rescheduled: true,
            }
          : c,
      ),
    );
    setNotifs((p) => [
      {
        id: Date.now(),
        text: `${cls.name} ${cls.grade} rescheduled to ${fmt} at ${timeFmt}`,
        type: "success",
        time: "Just now",
        read: false,
      },
      ...p,
    ]);
    toast(`✓ ${cls.name} rescheduled to ${fmt} at ${timeFmt}`, "success");
    setReschedTarget(null);
  };

  if (activeClass)
    return <ClassView cls={activeClass} onBack={() => setActiveClass(null)} />;

  return (
    <div className={`dash-root${sbOpen ? " sb-open" : " sb-closed"}`}>
      {sbOpen && (
        <div className="sb-overlay" onClick={() => setSbOpen(false)} />
      )}
      <Sidebar
        section={section}
        onNav={onNav}
        open={sbOpen}
        onToggle={() => setSbOpen(!sbOpen)}
        teacher={teacher}
        onLogout={onLogout}
      />
      <div className="dash-main">
        <TopBar
          teacher={teacher}
          onMenu={() => setSbOpen(!sbOpen)}
          search={search}
          onSearch={setSearch}
          section={section}
          unread={unread}
          notifs={notifs}
          showNotifs={showNotifs}
          onNotifToggle={() => {
            setShowNotifs(!showNotifs);
            if (!showNotifs)
              setNotifs((p) => p.map((n) => ({ ...n, read: true })));
          }}
          onAiOpen={() => setAiPanel(true)}
        />
        <div
          className="dash-content"
          onClick={() => showNotifs && setShowNotifs(false)}
        >
          {section === "dashboard" && (
            <HomeSection
              teacher={teacher}
              onNav={onNav}
              upcoming={upcoming}
              onAiOpen={() => setAiPanel(true)}
            />
          )}
          {section === "ongoing" && (
            <OngoingSection
              search={search}
              onStart={(c) => {
                setActiveClass(c);
                toast(`Opening ${c.name} — ${c.grade}`, "success");
              }}
            />
          )}
          {section === "upcoming" && (
            <UpcomingSection
              search={search}
              upcoming={upcoming}
              onReschedule={setReschedTarget}
            />
          )}
          {section === "attendance" && <AttendancePage search={search} />}
        </div>
      </div>
      {reschedTarget && (
        <RescheduleModal
          cls={reschedTarget}
          onConfirm={handleReschedule}
          onClose={() => setReschedTarget(null)}
        />
      )}
      {aiPanel && (
        <AIInsightsPanel
          onClose={() => setAiPanel(false)}
          upcoming={upcoming}
        />
      )}
    </div>
  );
}

const NAV = [
  { id: "dashboard", label: "Dashboard", emoji: "⊞" },
  { id: "ongoing", label: "Ongoing Classes", emoji: "▶" },
  { id: "upcoming", label: "Upcoming Classes", emoji: "📅" },
  { id: "attendance", label: "Attendance", emoji: "☑" },
];
function Sidebar({ section, onNav, open, onToggle, teacher, onLogout }) {
  return (
    <aside className={`sidebar${open ? " open" : " closed"}`}>
      <div className="sb-head">
        <div className="sb-brand-wrap">
          <span className="brand-gem sb">✦</span>
          {open && <span className="brand-text sb">EduFlow</span>}
        </div>
        <button className="sb-toggle" onClick={onToggle}>
          {open ? "‹" : "›"}
        </button>
      </div>
      {open && (
        <div className="sb-profile">
          <Avatar initials={teacher.initials} size={44} index={0} />
          <div className="sbp-info">
            <div className="sbp-name">{teacher.name}</div>
            <div className="sbp-role">{teacher.subject}</div>
          </div>
          <div className="sbp-online" title="Online" />
        </div>
      )}
      <nav className="sb-nav">
        {open && <div className="sb-sect-label">NAVIGATION</div>}
        {NAV.map((n, i) => (
          <button
            key={n.id}
            className={`sb-item${section === n.id ? " active" : ""}`}
            onClick={() => onNav(n.id)}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <span className="sb-emoji">{n.emoji}</span>
            {open && <span className="sb-label">{n.label}</span>}
            {section === n.id && <span className="sb-pip" />}
          </button>
        ))}
      </nav>
      <div className="sb-foot">
        <button className="sb-logout" onClick={onLogout}>
          <span className="sb-emoji">⏻</span>
          {open && <span className="sb-label">Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}

const TITLES = {
  dashboard: "Dashboard",
  ongoing: "Ongoing Classes",
  upcoming: "Upcoming Classes",
  attendance: "Attendance",
};
function TopBar({
  teacher,
  onMenu,
  search,
  onSearch,
  section,
  unread,
  notifs,
  showNotifs,
  onNotifToggle,
  onAiOpen,
}) {
  const now = useClock();
  const dateStr = now.toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const timeStr = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <header className="topbar">
      <div className="tb-left">
        <button className="menu-btn" onClick={onMenu}>
          ☰
        </button>
        <div className="tb-titles">
          <h1 className="tb-title">{TITLES[section]}</h1>
          <div className="tb-date">{dateStr}</div>
        </div>
      </div>
      <div className="tb-right">
        <div className="tb-clock">⏱ {timeStr}</div>
        <div className="search-bar">
          <span className="si">🔍</span>
          <input
            className="si-input"
            placeholder="Search classes, students…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
          {search && (
            <button className="si-clear" onClick={() => onSearch("")}>
              ✕
            </button>
          )}
        </div>
        <button className="ai-btn" onClick={onAiOpen} title="AI Insights">
          <span>🤖</span>
          <span className="ai-btn-label">AI Insights</span>
        </button>
        <div className="notif-wrap">
          <button
            className={`notif-btn${showNotifs ? " active" : ""}`}
            onClick={onNotifToggle}
          >
            🔔{unread > 0 && <span className="notif-badge">{unread}</span>}
          </button>
          {showNotifs && (
            <div className="notif-panel">
              <div className="np-head">
                <span className="np-title">Notifications</span>
                <span className="np-sub">{unread} new</span>
              </div>
              <div className="np-list">
                {notifs.map((n) => (
                  <div
                    key={n.id}
                    className={`np-item ${n.type}${n.read ? " read" : ""}`}
                  >
                    <div className="np-dot" />
                    <div className="np-body">
                      <div className="np-text">{n.text}</div>
                      <div className="np-time">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <Avatar initials={teacher.initials} size={36} index={0} />
      </div>
    </header>
  );
}

function HomeSection({ teacher, onNav, upcoming, onAiOpen }) {
  const missed = upcoming.filter((u) => u.status === "missed").length;
  const totalStudents = STUDENTS.length * ONGOING.length;
  const overallAtt = Math.round(
    STUDENTS.reduce((a, s) => a + (s.attended / s.total) * 100, 0) /
      STUDENTS.length,
  );
  const stats = [
    {
      label: "Ongoing Today",
      val: ONGOING.length,
      icon: "▶",
      color: "#E8621A",
      bg: "#FFF0E8",
      nav: "ongoing",
    },
    {
      label: "Upcoming Classes",
      val: upcoming.length,
      icon: "📅",
      color: "#7C3AED",
      bg: "#F3EEFF",
      nav: "upcoming",
    },
    {
      label: "Total Students",
      val: totalStudents,
      icon: "👥",
      color: "#059669",
      bg: "#ECFDF5",
      nav: "attendance",
    },
    {
      label: "Missed Classes",
      val: missed,
      icon: "⚠",
      color: "#DC2626",
      bg: "#FEF2F2",
      nav: "upcoming",
    },
  ];
  return (
    <div className="home-wrap">
      <div className="greeting-card">
        <div className="gc-content">
          <div className="gc-pill">✦ Teacher Dashboard</div>
          <h2 className="gc-name">{teacher.name}</h2>
          <p className="gc-sub">
            You have <strong>{ONGOING.length} active classes</strong> today.
            Overall attendance is at <strong>{overallAtt}%</strong>.
          </p>
          <div className="gc-actions">
            <RippleBtn
              className="gc-btn primary"
              onClick={() => onNav("ongoing")}
            >
              View Classes →
            </RippleBtn>
            <RippleBtn className="gc-btn secondary" onClick={onAiOpen}>
              🤖 AI Insights
            </RippleBtn>
          </div>
        </div>
        <div className="gc-art">
          {[...Array(3)].map((_, i) => (
            <div key={i} className={`gc-orb gc-orb-${i}`} />
          ))}
          <div className="gc-emoji">📚</div>
        </div>
      </div>
      <div className="stats-grid">
        {stats.map((s, i) => (
          <StatCard key={i} stat={s} delay={i * 80} onNav={onNav} />
        ))}
      </div>
      <div className="home-cols">
        <div className="home-col main">
          <div className="panel-head">
            <h3 className="panel-title">Live Classes</h3>
            <button className="see-all" onClick={() => onNav("ongoing")}>
              See all →
            </button>
          </div>
          <div className="live-classes">
            {ONGOING.map((c) => (
              <LiveClassCard key={c.id} cls={c} />
            ))}
          </div>
          <div className="panel-head" style={{ marginTop: 24 }}>
            <h3 className="panel-title">Upcoming Schedule</h3>
            <button className="see-all" onClick={() => onNav("upcoming")}>
              See all →
            </button>
          </div>
          <div className="mini-schedule">
            {upcoming.slice(0, 3).map((c) => (
              <div key={c.id} className={`ms-item ${c.status}`}>
                <span className="ms-icon">{c.icon}</span>
                <div className="ms-body">
                  <div className="ms-name">
                    {c.name} — {c.grade}
                  </div>
                  <div className="ms-meta">
                    {c.date} · {c.time}
                  </div>
                </div>
                <span className={`ms-badge ${c.status}`}>
                  {c.status === "missed" ? "Missed" : "Scheduled"}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="home-col side">
          <h3 className="panel-title">Class Attendance</h3>
          <AttDonut pct={overallAtt} />
          <div className="att-bands">
            {STUDENTS.slice(0, 5).map((s) => {
              const p = Math.round((s.attended / s.total) * 100);
              return (
                <div key={s.id} className="att-band">
                  <div className="ab-left">
                    <Avatar initials={s.initials} size={24} index={s.id - 1} />
                    <span className="ab-name">{s.name.split(" ")[0]}</span>
                  </div>
                  <div className="ab-bar">
                    <div
                      className="ab-fill"
                      style={{
                        width: `${p}%`,
                        background:
                          p >= 75 ? "#059669" : p >= 60 ? "#D97706" : "#DC2626",
                      }}
                    />
                  </div>
                  <span
                    className="ab-pct"
                    style={{
                      color:
                        p >= 75 ? "#059669" : p >= 60 ? "#D97706" : "#DC2626",
                    }}
                  >
                    {p}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ stat, delay, onNav }) {
  const count = useCounter(stat.val, 1000);
  return (
    <div
      className="stat-card"
      style={{
        "--sc": stat.color,
        "--sb": stat.bg,
        animationDelay: `${delay}ms`,
      }}
      onClick={() => onNav(stat.nav)}
    >
      <div className="sc-icon">{stat.icon}</div>
      <div className="sc-val">{count}</div>
      <div className="sc-label">{stat.label}</div>
      <div className="sc-arrow">→</div>
    </div>
  );
}

function LiveClassCard({ cls }) {
  const elapsed = useElapsed(cls.startedAt);
  return (
    <div className="lcc" style={{ "--cc": cls.accentColor }}>
      <div className="lcc-left">
        <div className="lcc-icon">{cls.icon}</div>
        <div>
          <div className="lcc-name">
            {cls.name} — {cls.grade}
          </div>
          <div className="lcc-meta">
            {cls.time} · {cls.room}
          </div>
        </div>
      </div>
      <div className="lcc-right">
        <div className="lcc-timer">⏱ {elapsed}m</div>
        <div className="live-dot">● LIVE</div>
      </div>
    </div>
  );
}

function AttDonut({ pct }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  return (
    <div className="att-donut-wrap">
      <svg viewBox="0 0 130 130" className="att-donut">
        <circle
          cx="65"
          cy="65"
          r={r}
          fill="none"
          stroke="#F0E8DC"
          strokeWidth="12"
        />
        <circle
          cx="65"
          cy="65"
          r={r}
          fill="none"
          stroke="#E8621A"
          strokeWidth="12"
          strokeDasharray={`${(pct / 100) * circ} ${circ}`}
          strokeLinecap="round"
          strokeDashoffset={circ * 0.25}
          style={{ transition: "stroke-dasharray 1.2s ease" }}
        />
        <text x="65" y="60" textAnchor="middle" className="donut-pct">
          {pct}%
        </text>
        <text x="65" y="76" textAnchor="middle" className="donut-sub">
          Overall
        </text>
      </svg>
    </div>
  );
}

function OngoingSection({ search, onStart }) {
  const filtered = ONGOING.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.grade.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="section-wrap">
      <div className="sw-header">
        <div>
          <h2 className="sw-title">Ongoing Classes</h2>
          <p className="sw-sub">{ONGOING.length} classes live right now</p>
        </div>
        <div className="live-chip">● LIVE NOW</div>
      </div>
      {filtered.length === 0 && (
        <EmptyState msg="No classes match your search." />
      )}
      <div className="ongoing-grid">
        {filtered.map((c, i) => (
          <OngoingCard key={c.id} cls={c} delay={i * 100} onStart={onStart} />
        ))}
      </div>
      <div className="tip-bar">
        <span>💡</span>
        <span>
          Click <strong>Start Class</strong> to open the classroom and mark
          attendance in real-time.
        </span>
      </div>
    </div>
  );
}
function OngoingCard({ cls, delay, onStart }) {
  const elapsed = useElapsed(cls.startedAt);
  const [btnRef, ripple] = useRipple();
  return (
    <div
      className="oc"
      style={{ "--cc": cls.accentColor, animationDelay: `${delay}ms` }}
    >
      <div className="oc-ribbon" />
      <div className="oc-top">
        <div className="oc-icon">{cls.icon}</div>
        <div className="oc-badge">LIVE · {elapsed}m</div>
      </div>
      <h3 className="oc-name">{cls.name}</h3>
      <div className="oc-grade">{cls.grade}</div>
      <div className="oc-metas">
        <div className="oc-meta">⏰ {cls.time}</div>
        <div className="oc-meta">📍 {cls.room}</div>
        <div className="oc-meta">👥 {cls.studentCount} students</div>
      </div>
      <div className="oc-progress">
        <div
          className="oc-prog-fill"
          style={{ width: `${Math.min(100, (elapsed / 90) * 100)}%` }}
        />
      </div>
      <RippleBtn
        ref={btnRef}
        className="start-btn"
        onClick={(e) => {
          ripple(e);
          onStart(cls);
        }}
      >
        Start Class →
      </RippleBtn>
    </div>
  );
}

function UpcomingSection({ search, upcoming, onReschedule }) {
  const [filter, setFilter] = useState("all");
  const filtered = upcoming.filter((c) => {
    const q = search.toLowerCase();
    const matchS =
      c.name.toLowerCase().includes(q) ||
      c.grade.toLowerCase().includes(q) ||
      c.date.toLowerCase().includes(q);
    const matchF = filter === "all" || c.status === filter;
    return matchS && matchF;
  });
  const counts = {
    all: upcoming.length,
    scheduled: upcoming.filter((u) => u.status === "scheduled").length,
    missed: upcoming.filter((u) => u.status === "missed").length,
  };
  return (
    <div className="section-wrap">
      <div className="sw-header">
        <div>
          <h2 className="sw-title">Upcoming Classes</h2>
          <p className="sw-sub">
            {counts.scheduled} scheduled ·{" "}
            <span className="red">{counts.missed} missed</span>
          </p>
        </div>
      </div>
      <div className="filter-row">
        {["all", "scheduled", "missed"].map((f) => (
          <button
            key={f}
            className={`filter-btn${filter === f ? " active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f === "all"
              ? "All"
              : f === "scheduled"
                ? "✅ Scheduled"
                : "⚠ Missed"}
            <span className="fc">{counts[f]}</span>
          </button>
        ))}
      </div>
      {filtered.length === 0 && (
        <EmptyState msg="No classes match your criteria." />
      )}
      <div className="upcoming-list">
        {filtered.map((c, i) => (
          <UpcomingCard
            key={c.id}
            cls={c}
            delay={i * 60}
            onReschedule={() => onReschedule(c)}
          />
        ))}
      </div>
    </div>
  );
}
function UpcomingCard({ cls, delay, onReschedule }) {
  const [btnRef, ripple] = useRipple();
  return (
    <div
      className={`uc${cls.status === "missed" ? " missed" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="uc-icon">{cls.icon}</div>
      <div className="uc-body">
        <div className="uc-top">
          <div>
            <span className="uc-name">{cls.name}</span>
            <span className="uc-grade"> — {cls.grade}</span>
          </div>
          <span className={`uc-badge ${cls.status}`}>
            {cls.status === "missed"
              ? "⚠ Missed"
              : cls.rescheduled
                ? "🔄 Rescheduled"
                : "✓ Scheduled"}
          </span>
        </div>
        <div className="uc-meta-row">
          <span>📅 {cls.date}</span>
          <span>
            ⏰ {cls.time.includes(":") ? formatTime(cls.time) : cls.time}
          </span>
        </div>
        {cls.status === "missed" && (
          <div className="missed-alert">
            This class was not conducted. Please reschedule at your convenience.
          </div>
        )}
        {cls.rescheduled && (
          <div className="rescheduled-note">✓ Rescheduled successfully</div>
        )}
      </div>
      <RippleBtn
        ref={btnRef}
        className={`reschedule-btn${cls.status === "missed" ? " urgent" : ""}`}
        onClick={(e) => {
          ripple(e);
          onReschedule();
        }}
      >
        {cls.status === "missed" ? "📅 Reschedule" : "✏ Reschedule"}
      </RippleBtn>
    </div>
  );
}
function formatTime(t) {
  const [h, m] = t.split(":");
  const hr = parseInt(h);
  const p = hr >= 12 ? "PM" : "AM";
  const h12 = hr > 12 ? hr - 12 : hr === 0 ? 12 : hr;
  return `${h12}:${m} ${p}`;
}

function RescheduleModal({ cls, onConfirm, onClose }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selDate, setSelDate] = useState(null);
  const [hour, setHour] = useState("09");
  const [min, setMin] = useState("00");
  const [period, setPeriod] = useState("AM");
  const [step, setStep] = useState(1);

  const yr = viewDate.getFullYear(),
    mo = viewDate.getMonth();
  const daysInMo = new Date(yr, mo + 1, 0).getDate();
  const firstDay = new Date(yr, mo, 1).getDay();

  const isPast = (d) =>
    new Date(yr, mo, d) <
    new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const isToday = (d) =>
    today.getDate() === d &&
    today.getMonth() === mo &&
    today.getFullYear() === yr;
  const isSel = (d) =>
    selDate &&
    selDate.getDate() === d &&
    selDate.getMonth() === mo &&
    selDate.getFullYear() === yr;

  const grid = [];
  for (let i = 0; i < firstDay; i++) grid.push(null);
  for (let d = 1; d <= daysInMo; d++) grid.push(d);
  while (grid.length % 7 !== 0) grid.push(null);

  const handleConfirm = () => {
    if (!selDate) return;
    const yy = selDate.getFullYear();
    const mm = String(selDate.getMonth() + 1).padStart(2, "0");
    const dd = String(selDate.getDate()).padStart(2, "0");
    let h = parseInt(hour);
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    const timeStr = `${String(h).padStart(2, "0")}:${min}`;
    onConfirm(cls, `${yy}-${mm}-${dd}`, timeStr);
  };

  const hours = Array.from({ length: 12 }, (_, i) =>
    String(i + 1).padStart(2, "0"),
  );
  const minutes = [
    "00",
    "05",
    "10",
    "15",
    "20",
    "25",
    "30",
    "35",
    "40",
    "45",
    "50",
    "55",
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="modal-icon">{cls.icon}</div>
            <div className="modal-subject">
              {cls.name} — {cls.grade}
            </div>
            <h3 className="modal-title">Reschedule Class</h3>
          </div>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-steps">
          {["Choose Date", "Set Time", "Confirm"].map((s, i) => (
            <div
              key={i}
              className={`ms-step${step > i + 1 ? " done" : step === i + 1 ? " active" : ""}`}
              onClick={() => {
                if (i === 0 || (i === 1 && selDate) || (i === 2 && selDate))
                  setStep(i + 1);
              }}
            >
              <div className="mss-num">{step > i + 1 ? "✓" : i + 1}</div>
              <span>{s}</span>
            </div>
          ))}
        </div>
        {step === 1 && (
          <div className="cal-wrap">
            <div className="cal-nav">
              <button
                className="cal-nav-btn"
                onClick={() => setViewDate(new Date(yr, mo - 1, 1))}
              >
                ‹
              </button>
              <span className="cal-month">
                {MONTHS[mo]} {yr}
              </span>
              <button
                className="cal-nav-btn"
                onClick={() => setViewDate(new Date(yr, mo + 1, 1))}
              >
                ›
              </button>
            </div>
            <div className="cal-days-head">
              {DAYS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="cal-grid">
              {grid.map((d, i) => (
                <button
                  key={i}
                  className={`cal-day${!d ? " empty" : ""}${d && isPast(d) ? " past" : ""}${d && isToday(d) ? " today" : ""}${d && isSel(d) ? " selected" : ""}`}
                  disabled={!d || isPast(d)}
                  onClick={() => {
                    if (d && !isPast(d)) {
                      setSelDate(new Date(yr, mo, d));
                      setStep(2);
                    }
                  }}
                >
                  {d || ""}
                </button>
              ))}
            </div>
            {selDate && (
              <div className="cal-selected-info">
                Selected:{" "}
                <strong>
                  {selDate.toLocaleDateString("en-IN", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </strong>
              </div>
            )}
          </div>
        )}
        {step === 2 && (
          <div className="time-wrap">
            <div className="time-display">
              {hour}:{min} {period}
            </div>
            <div className="time-pickers">
              <div className="tp-col">
                <div className="tp-label">Hour</div>
                <div className="tp-list">
                  {hours.map((h) => (
                    <button
                      key={h}
                      className={`tp-opt${hour === h ? " active" : ""}`}
                      onClick={() => setHour(h)}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>
              <div className="tp-sep">:</div>
              <div className="tp-col">
                <div className="tp-label">Minute</div>
                <div className="tp-list">
                  {minutes.map((m) => (
                    <button
                      key={m}
                      className={`tp-opt${min === m ? " active" : ""}`}
                      onClick={() => setMin(m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="tp-col">
                <div className="tp-label">Period</div>
                <div className="tp-period">
                  {["AM", "PM"].map((p) => (
                    <button
                      key={p}
                      className={`tp-per-btn${period === p ? " active" : ""}`}
                      onClick={() => setPeriod(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button className="time-next-btn" onClick={() => setStep(3)}>
              Continue →
            </button>
          </div>
        )}
        {step === 3 && selDate && (
          <div className="confirm-wrap">
            <div className="confirm-card">
              <div className="confirm-icon">📅</div>
              <div className="confirm-details">
                <div className="cd-label">Class</div>
                <div className="cd-val">
                  {cls.name} — {cls.grade}
                </div>
              </div>
              <div className="confirm-details">
                <div className="cd-label">New Date</div>
                <div className="cd-val">
                  {selDate.toLocaleDateString("en-IN", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
              <div className="confirm-details">
                <div className="cd-label">New Time</div>
                <div className="cd-val">
                  {hour}:{min} {period}
                </div>
              </div>
            </div>
            <div className="confirm-note">
              ⚠ This will mark the original session as rescheduled and notify
              all students.
            </div>
          </div>
        )}
        <div className="modal-footer">
          <button
            className="modal-back-btn"
            onClick={() => (step > 1 ? setStep(step - 1) : onClose())}
          >
            {step === 1 ? "Cancel" : "← Back"}
          </button>
          {step < 3 ? (
            <RippleBtn
              className="modal-next-btn"
              onClick={() => {
                if (step === 1 && selDate) setStep(2);
                if (step === 2) setStep(3);
              }}
              disabled={step === 1 && !selDate}
            >
              Next Step →
            </RippleBtn>
          ) : (
            <RippleBtn className="modal-confirm-btn" onClick={handleConfirm}>
              ✓ Confirm Reschedule
            </RippleBtn>
          )}
        </div>
      </div>
    </div>
  );
}

function AIInsightsPanel({ onClose, upcoming }) {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const toast = useToast();

  const overallAtt = Math.round(
    STUDENTS.reduce((a, s) => a + (s.attended / s.total) * 100, 0) /
      STUDENTS.length,
  );
  const atRisk = STUDENTS.filter((s) => (s.attended / s.total) * 100 < 75);
  const missed = upcoming.filter((u) => u.status === "missed").length;

  const generate = async () => {
    setLoading(true);
    try {
      const prompt = `You are an educational analytics AI. Analyze this classroom data and provide exactly 4 concise, actionable insights for the teacher. Format as JSON array of objects with keys: "title" (short 4-word max), "insight" (1-2 sentences), "action" (1 short action step), "priority" ("high"/"medium"/"low").

Data:
- Overall class attendance: ${overallAtt}%
- Students at risk (below 75%): ${atRisk.map((s) => s.name + " " + Math.round((s.attended / s.total) * 100) + "%").join(", ")}
- Missed classes: ${missed}
- Total students: ${STUDENTS.length}
- Ongoing today: ${ONGOING.length} classes

Return ONLY the JSON array, no other text.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || "[]";
      const clean = text.replace(/```json|```/g, "").trim();
      setInsights(JSON.parse(clean));
      setGenerated(true);
    } catch {
      toast("Could not connect to AI. Showing sample insights.", "error");
      setInsights([
        {
          title: "Attendance Warning",
          insight: `${atRisk.length} students are below the 75% attendance threshold and may be at academic risk.`,
          action: "Send personalized alerts to parents.",
          priority: "high",
        },
        {
          title: "Missed Class Backlog",
          insight: `${missed} classes remain unscheduled, creating curriculum gaps.`,
          action: "Use the Reschedule feature to plan makeup sessions.",
          priority: "high",
        },
        {
          title: "Strong Performers",
          insight: `${STUDENTS.filter((s) => (s.attended / s.total) * 100 >= 90).length} students maintain 90%+ attendance — reward engagement.`,
          action: "Recognize top attendees in the next class.",
          priority: "low",
        },
        {
          title: "Optimize Schedule",
          insight: `Classes with low engagement often benefit from time-slot adjustments.`,
          action: "Survey students about preferred class timings.",
          priority: "medium",
        },
      ]);
      setGenerated(true);
    }
    setLoading(false);
  };

  const priorityColors = { high: "#DC2626", medium: "#D97706", low: "#059669" };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="ai-panel" onClick={(e) => e.stopPropagation()}>
        <div className="aip-head">
          <div className="aip-title-wrap">
            <span className="aip-icon">🤖</span>
            <h3 className="aip-title">AI Class Insights</h3>
          </div>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <p className="aip-sub">
          Powered by Claude AI · Analyzes attendance, patterns & scheduling gaps
        </p>
        {!generated && (
          <div className="aip-empty">
            <div className="aip-empty-icon">✨</div>
            <p>
              Get personalized insights about your class attendance patterns,
              at-risk students, and scheduling recommendations.
            </p>
            <RippleBtn
              className="aip-gen-btn"
              onClick={generate}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spin" />
                  <span>Analyzing…</span>
                </>
              ) : (
                "Generate AI Insights →"
              )}
            </RippleBtn>
          </div>
        )}
        {generated && insights && (
          <div className="aip-insights">
            {insights.map((ins, i) => (
              <div
                key={i}
                className="aip-card"
                style={{
                  animationDelay: `${i * 100}ms`,
                  "--pc": priorityColors[ins.priority],
                }}
              >
                <div className="aip-card-head">
                  <span
                    className="aip-pri"
                    style={{
                      background: `${priorityColors[ins.priority]}20`,
                      color: priorityColors[ins.priority],
                    }}
                  >
                    {ins.priority.toUpperCase()}
                  </span>
                  <span className="aip-card-title">{ins.title}</span>
                </div>
                <p className="aip-insight">{ins.insight}</p>
                <div className="aip-action">
                  <span>→</span>
                  {ins.action}
                </div>
              </div>
            ))}
            <RippleBtn
              className="aip-regen-btn"
              onClick={generate}
              disabled={loading}
            >
              {loading ? "Regenerating…" : "🔄 Regenerate"}
            </RippleBtn>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// CLASS VIEW  ←  CHANGED: toggle removed, rect button added
// ═══════════════════════════════════════════════════════════════
function ClassView({ cls, onBack }) {
  const [att, setAtt] = useState(() =>
    Object.fromEntries(STUDENTS.map((s) => [s.id, true])),
  );
  const [saved, setSaved] = useState(false);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(new Set());
  const toast = useToast();
  const elapsed = useElapsed(cls.startedAt);

  const toggle = (id) => {
    setAtt((p) => ({ ...p, [id]: !p[id] }));
    setSaved(false);
  };
  const markAll = (v) => {
    setAtt(Object.fromEntries(STUDENTS.map((s) => [s.id, v])));
    setSaved(false);
  };

  const presentCount = Object.values(att).filter(Boolean).length;
  const total = STUDENTS.length;
  const pct = Math.round((presentCount / total) * 100);

  const filtered = STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.includes(search),
  );

  const handleSave = () => {
    setSaved(true);
    toast("✓ Attendance saved for " + cls.name + " — " + cls.grade, "success");
    setTimeout(() => setSaved(false), 4000);
  };
  const handleExport = () => {
    const rows = [
      "Roll,Name,Status",
      ...STUDENTS.map(
        (s) => `${s.roll},${s.name},${att[s.id] ? "Present" : "Absent"}`,
      ),
    ].join("\n");
    const a = document.createElement("a");
    a.href = "data:text/csv," + encodeURIComponent(rows);
    a.download = `${cls.name}_${cls.grade}_attendance.csv`;
    a.click();
    toast("📥 Attendance exported as CSV", "info");
  };

  const toggleSelect = (id) =>
    setSelected((p) => {
      const n = new Set(p);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  const bulkPresent = () => {
    setAtt((p) => ({
      ...p,
      ...Object.fromEntries([...selected].map((id) => [id, true])),
    }));
    setSelected(new Set());
  };
  const bulkAbsent = () => {
    setAtt((p) => ({
      ...p,
      ...Object.fromEntries([...selected].map((id) => [id, false])),
    }));
    setSelected(new Set());
  };

  return (
    <div className="cv-root">
      <div className="cv-topbar" style={{ "--cc": cls.accentColor }}>
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <div className="cv-info">
          <span className="cv-ico">{cls.icon}</span>
          <div>
            <div className="cv-name">
              {cls.name} — {cls.grade}
            </div>
            <div className="cv-meta">
              {cls.time} · {cls.room} · ⏱ {elapsed}m elapsed
            </div>
          </div>
        </div>
        <div className="cv-right">
          <div className="live-chip-sm">● LIVE</div>
          <RippleBtn className="export-btn" onClick={handleExport}>
            📥 Export
          </RippleBtn>
        </div>
      </div>

      <div className="cv-body">
        <div className="cv-stats">
          {[
            ["Present", presentCount, "#059669"],
            ["Absent", total - presentCount, "#DC2626"],
            ["Total", total, "#1C1000"],
            [`${pct}%`, "Today", "#E8621A"],
          ].map(([v, l, c], i) => (
            <div key={i} className="cvs-card">
              <div className="cvs-val" style={{ color: c }}>
                {v}
              </div>
              <div className="cvs-label">{l}</div>
            </div>
          ))}
        </div>
        <div className="cv-controls">
          <div className="search-bar cv-search">
            <span className="si">🔍</span>
            <input
              className="si-input"
              placeholder="Search student…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="si-clear" onClick={() => setSearch("")}>
                ✕
              </button>
            )}
          </div>
          <div className="cv-btns">
            <RippleBtn
              className="mark-btn present"
              onClick={() => markAll(true)}
            >
              ✓ All Present
            </RippleBtn>
            <RippleBtn
              className="mark-btn absent"
              onClick={() => markAll(false)}
            >
              ✗ All Absent
            </RippleBtn>
          </div>
        </div>

        {selected.size > 0 && (
          <div className="bulk-bar">
            <span>
              {selected.size} student{selected.size > 1 ? "s" : ""} selected
            </span>
            <RippleBtn className="bulk-btn present" onClick={bulkPresent}>
              Mark Present
            </RippleBtn>
            <RippleBtn className="bulk-btn absent" onClick={bulkAbsent}>
              Mark Absent
            </RippleBtn>
            <button
              className="bulk-clear"
              onClick={() => setSelected(new Set())}
            >
              ✕
            </button>
          </div>
        )}

        <div className="student-table">
          <div className="st-head">
            <span>#</span>
            <span>Student</span>
            <span>Roll</span>
            <span>History</span>
            <span>Today</span>
          </div>
          {filtered.map((s, i) => {
            const op = Math.round((s.attended / s.total) * 100);
            const isP = att[s.id];
            const isSel = selected.has(s.id);
            return (
              <div
                key={s.id}
                className={`st-row${isP ? " present" : " absent"}${isSel ? " sel" : ""}`}
                style={{ animationDelay: `${i * 35}ms` }}
              >
                <div className="st-check" onClick={() => toggleSelect(s.id)}>
                  <div className={`check-box${isSel ? " checked" : ""}`}>
                    {isSel ? "✓" : ""}
                  </div>
                </div>
                <div className="st-student">
                  <Avatar initials={s.initials} size={34} index={s.id - 1} />
                  <span className="st-name">{s.name}</span>
                </div>
                <span className="st-roll">{s.roll}</span>
                <div className="st-hist">
                  <span
                    className="hist-pct"
                    style={{
                      color:
                        op >= 75 ? "#059669" : op >= 60 ? "#D97706" : "#DC2626",
                    }}
                  >
                    {op}%
                  </span>
                </div>

                {/* ── CHANGED: replaced toggle+label with a single rect button ── */}
                <div className="st-toggle-cell">
                  <button
                    className="att-rect-btn"
                    data-present={isP}
                    onClick={() => toggle(s.id)}
                  >
                    {isP ? "Present" : "Absent"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cv-footer">
          <span className="cv-foot-info">
            Showing {filtered.length}/{total} students · {presentCount} present
          </span>
          <RippleBtn
            className={`save-btn${saved ? " saved" : ""}`}
            onClick={handleSave}
          >
            {saved ? "✓ Saved!" : "Save Attendance"}
          </RippleBtn>
        </div>
      </div>
    </div>
  );
}

function AttendancePage({ search }) {
  const [sort, setSort] = useState("pct");
  const sorted = [...STUDENTS]
    .filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.roll.includes(search),
    )
    .sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : sort === "roll"
          ? parseInt(a.roll) - parseInt(b.roll)
          : b.attended / b.total - a.attended / a.total,
    );
  const avg = Math.round(
    STUDENTS.reduce((a, s) => a + (s.attended / s.total) * 100, 0) /
      STUDENTS.length,
  );

  return (
    <div className="section-wrap">
      <div className="sw-header">
        <div>
          <h2 className="sw-title">Attendance Overview</h2>
          <p className="sw-sub">Mathematics Grade 10A · All Students</p>
        </div>
        <div className="att-avg-badge">
          <span className="aab-val">{avg}%</span>
          <span className="aab-lab">Class Avg</span>
        </div>
      </div>
      <div className="att-risk-row">
        {[
          {
            label: "On Track ≥75%",
            val: STUDENTS.filter((s) => (s.attended / s.total) * 100 >= 75)
              .length,
            cls: "good",
          },
          {
            label: "Warning 60–74%",
            val: STUDENTS.filter((s) => {
              const p = (s.attended / s.total) * 100;
              return p >= 60 && p < 75;
            }).length,
            cls: "warn",
          },
          {
            label: "At Risk <60%",
            val: STUDENTS.filter((s) => (s.attended / s.total) * 100 < 60)
              .length,
            cls: "risk",
          },
        ].map((r) => (
          <div key={r.cls} className={`risk-card ${r.cls}`}>
            <div className="rc-val">{r.val}</div>
            <div className="rc-lab">{r.label}</div>
          </div>
        ))}
      </div>
      <div className="sort-bar">
        <span className="sort-lbl">Sort:</span>
        {["name", "roll", "pct"].map((s) => (
          <button
            key={s}
            className={`sort-btn${sort === s ? " active" : ""}`}
            onClick={() => setSort(s)}
          >
            {s === "name" ? "Name" : s === "roll" ? "Roll No." : "Attendance %"}
          </button>
        ))}
      </div>
      <div className="att-table">
        <div className="att-th">
          <span>Student</span>
          <span>Roll</span>
          <span>Attended</span>
          <span>Progress</span>
          <span>Status</span>
        </div>
        {sorted.map((s, i) => {
          const p = Math.round((s.attended / s.total) * 100);
          const st = p >= 75 ? "on-track" : p >= 60 ? "warning" : "at-risk";
          return (
            <div
              key={s.id}
              className="att-tr"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="att-student">
                <Avatar initials={s.initials} size={32} index={s.id - 1} />
                <span>{s.name}</span>
              </div>
              <span className="att-roll">{s.roll}</span>
              <span className="att-count">
                {s.attended}/{s.total}
              </span>
              <div className="att-prog">
                <span
                  className="ap-pct"
                  style={{
                    color:
                      p >= 75 ? "#059669" : p >= 60 ? "#D97706" : "#DC2626",
                  }}
                >
                  {p}%
                </span>
              </div>
              <span className={`att-status ${st}`}>
                {st === "on-track"
                  ? "✓ On Track"
                  : st === "warning"
                    ? "⚠ Warning"
                    : "✗ At Risk"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Avatar({ initials, size, index }) {
  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        background: PALETTE[index % PALETTE.length],
        fontSize: size * 0.36,
      }}
    >
      {initials}
    </div>
  );
}
function EmptyState({ msg }) {
  return (
    <div className="empty">
      <div className="empty-ico">🔍</div>
      <div>{msg}</div>
    </div>
  );
}
const RippleBtn = ({
  children,
  className,
  onClick,
  disabled,
  style,
  ref: _ref,
}) => {
  const [ripples, setRipples] = useState([]);
  const elRef = useRef(null);
  const handleClick = (e) => {
    if (disabled) return;
    const el = elRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const d = Math.max(el.clientWidth, el.clientHeight) * 2;
    const id = Date.now();
    setRipples((p) => [
      ...p,
      { id, x: e.clientX - r.left - d / 2, y: e.clientY - r.top - d / 2, d },
    ]);
    setTimeout(() => setRipples((p) => p.filter((r) => r.id !== id)), 700);
    onClick && onClick(e);
  };
  return (
    <button
      ref={elRef}
      className={`ripple-btn ${className || ""}`}
      onClick={handleClick}
      disabled={disabled}
      style={style}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple"
          style={{ width: r.d, height: r.d, left: r.x, top: r.y }}
        />
      ))}
    </button>
  );
};
function Field({ label, icon, error, suffix, children }) {
  return (
    <div className={`field${error ? " err" : ""}`}>
      <label className="f-label">{label}</label>
      <div className="f-wrap">
        <span className="f-icon">{icon}</span>
        {children}
        {suffix}
      </div>
      {error && <span className="f-err">{error}</span>}
    </div>
  );
}
function ToastStack({ toasts }) {
  return (
    <div className="toast-stack">
      {toasts.map((t) => (
        <div key={t.id} className={`toast t-${t.type}`}>
          <span className="t-ico">
            {t.type === "success" ? "✓" : t.type === "error" ? "✗" : "ℹ"}
          </span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;0,700;0,900;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#FDF8F3;--card:#FFFFFF;--sidebar:#2D1B0E;--sidebar2:#3D2A18;
  --primary:#D4622A;--primary-d:#B5501F;--primary-l:#FEF0E7;--primary-20:rgba(212,98,42,.2);
  --purple:#8B5CF6;--green:#16A34A;--red:#DC2626;--amber:#D97706;
  --text:#1C1007;--text2:#5C3D22;--text3:#9C7B5E;
  --border:#EDE3D8;--card-shadow:0 1px 3px rgba(0,0,0,.04),0 8px 24px rgba(0,0,0,.05);
  --shadow-lg:0 20px 60px rgba(0,0,0,.12);--radius:16px;--radius-sm:10px;
  --sb:260px;--sb-closed:68px;--topbar:68px;
  --ease:cubic-bezier(.4,0,.2,1);--spring:cubic-bezier(.34,1.56,.64,1);
  --font-h:'Fraunces',Georgia,serif;--font:'DM Sans',system-ui,sans-serif;
}
html,body,#root{height:100%}
body{font-family:var(--font);background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased}
button{font-family:var(--font);cursor:pointer;border:none;outline:none;background:none}
input{font-family:var(--font);border:none;outline:none;background:none}

.ripple-btn{position:relative;overflow:hidden}
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.3);animation:rippleAnim .65s var(--ease) forwards;pointer-events:none}
@keyframes rippleAnim{from{transform:scale(0);opacity:1}to{transform:scale(1);opacity:0}}

.login-root{display:flex;height:100vh;overflow:hidden}
.login-left{width:44%;background:var(--sidebar);position:relative;overflow:hidden;display:flex;align-items:center}
.orb{position:absolute;border-radius:50%;filter:blur(60px);animation:orbFloat 8s ease-in-out infinite}
.orb-1{width:350px;height:350px;background:rgba(232,98,26,.25);top:-80px;left:-80px;animation-delay:0s}
.orb-2{width:250px;height:250px;background:rgba(124,58,237,.2);bottom:50px;left:100px;animation-delay:2s}
.orb-3{width:200px;height:200px;background:rgba(232,98,26,.15);top:50%;right:-50px;animation-delay:4s}
.orb-4{width:150px;height:150px;background:rgba(5,150,105,.1);bottom:-30px;right:80px;animation-delay:1s}
.orb-5{width:100px;height:100px;background:rgba(232,98,26,.2);top:30%;left:200px;animation-delay:3s}
.orb-6{width:80px;height:80px;background:rgba(219,39,119,.15);top:15%;right:20px;animation-delay:5s}
@keyframes orbFloat{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(15px,-20px) scale(1.05)}66%{transform:translate(-10px,10px) scale(.95)}}

.login-left-inner{padding:56px;position:relative;z-index:1;width:100%}
.login-brand{display:flex;align-items:center;gap:10px;margin-bottom:48px}
.brand-gem{font-size:26px;color:var(--primary);filter:drop-shadow(0 0 8px rgba(232,98,26,.5))}
.brand-gem.sm{font-size:20px}
.brand-gem.sb{font-size:20px}
.brand-text{font-family:var(--font-h);font-size:20px;font-weight:700;color:#FAF6F0;letter-spacing:-.2px}
.brand-text.sm{color:var(--text);font-size:18px}
.brand-text.sb{color:#FAF6F0}
.lh-label{font-size:11px;font-weight:700;letter-spacing:2.5px;color:var(--primary);opacity:.9;margin-bottom:14px;text-transform:uppercase}
.lh-title{font-family:var(--font-h);font-size:clamp(34px,3.5vw,52px);color:#FAF6F0;line-height:1.12;font-weight:700;margin-bottom:36px}
.lh-title em{color:var(--primary);font-style:italic}
.login-features{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:36px}
.lf-chip{display:flex;align-items:center;gap:6px;padding:7px 14px;border-radius:40px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);color:rgba(250,246,240,.75);font-size:13px;font-weight:500}
.login-stats-row{display:flex;gap:32px}
.lst-n{font-family:var(--font-h);font-size:26px;font-weight:800;color:var(--primary);line-height:1}
.lst-l{font-size:12px;color:rgba(250,246,240,.5);font-weight:500;margin-top:3px}

.login-right{flex:1;display:flex;align-items:center;justify-content:center;padding:40px;overflow-y:auto}
.login-card{width:100%;max-width:430px;animation:fadeUp .5s var(--ease) both}
.lc-brand{display:flex;align-items:center;gap:8px;margin-bottom:28px}
.lc-title{font-family:var(--font-h);font-size:30px;font-weight:700;color:var(--text);margin-bottom:6px}
.lc-sub{font-size:14px;color:var(--text3);margin-bottom:24px}
.demo-pill{display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--primary-l);border:1px solid rgba(232,98,26,.25);border-radius:var(--radius-sm);margin-bottom:24px;font-size:13px;color:var(--text2)}
.demo-pill strong{color:var(--primary)}
.dp-dot{width:8px;height:8px;border-radius:50%;background:var(--green);animation:blink 1.5s infinite;flex-shrink:0}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}

.field{margin-bottom:18px}
.field.err .f-wrap{border-color:var(--red)}
.f-label{display:block;font-size:13px;font-weight:600;color:var(--text2);margin-bottom:7px}
.f-wrap{display:flex;align-items:center;gap:10px;border:1.5px solid var(--border);border-radius:var(--radius-sm);background:var(--card);padding:0 14px;height:50px;transition:border-color .2s,box-shadow .2s}
.f-wrap:focus-within{border-color:var(--primary);box-shadow:0 0 0 3px rgba(232,98,26,.12)}
.f-icon{font-size:16px}
.finput{flex:1;font-size:15px;color:var(--text);height:100%}
.finput::placeholder{color:var(--text3)}
.eye-btn{font-size:18px;background:none;border:none;cursor:pointer;line-height:1;padding:0}
.f-err{display:block;font-size:12px;color:var(--red);margin-top:5px;font-weight:500}

.login-btn{width:100%;height:52px;border-radius:var(--radius-sm);background:var(--primary);color:#fff;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px;transition:background .2s,transform .15s,box-shadow .2s}
.login-btn:hover:not(:disabled){background:var(--primary-d);transform:translateY(-1px);box-shadow:0 8px 24px rgba(232,98,26,.38)}
.login-btn:disabled{opacity:.7;cursor:not-allowed}
.btn-arrow{font-size:20px}
.spin{width:20px;height:20px;border-radius:50%;border:2.5px solid rgba(255,255,255,.3);border-top-color:#fff;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

.app-root{height:100vh;overflow:hidden}
.dash-root{display:flex;height:100vh;overflow:hidden;position:relative}
.sb-overlay{position:fixed;inset:0;background:rgba(0,0,0,.3);z-index:150;display:none}
@media(max-width:768px){.dash-root.sb-open .sb-overlay{display:block}}

.sidebar{width:var(--sb);background:var(--sidebar);flex-shrink:0;display:flex;flex-direction:column;overflow:hidden;transition:width .3s var(--ease);z-index:200;position:relative}
.sidebar.closed{width:var(--sb-closed)}
@media(max-width:768px){.sidebar{position:fixed;top:0;left:0;height:100vh;transform:translateX(-100%);transition:transform .3s var(--ease),width .3s var(--ease)}.sidebar.open{transform:translateX(0)}}

.sb-head{display:flex;align-items:center;justify-content:space-between;padding:18px 14px;border-bottom:1px solid rgba(255,255,255,.06);min-height:68px}
.sb-brand-wrap{display:flex;align-items:center;gap:9px;overflow:hidden}
.sb-toggle{width:30px;height:30px;border-radius:8px;background:rgba(255,255,255,.07);color:rgba(255,255,255,.6);font-size:14px;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;flex-shrink:0;transition:all .2s;font-weight:700}
.sb-toggle:hover{background:rgba(255,255,255,.15);color:#fff}

.sb-profile{display:flex;align-items:center;gap:11px;padding:14px 14px 18px;border-bottom:1px solid rgba(255,255,255,.06);position:relative}
.sbp-name{font-size:13px;font-weight:700;color:#FAF6F0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sbp-role{font-size:11px;color:rgba(250,246,240,.45);margin-top:2px;white-space:nowrap}
.sbp-online{width:9px;height:9px;border-radius:50%;background:var(--green);position:absolute;bottom:22px;left:43px;border:2px solid var(--sidebar);animation:blink 2s infinite}

.sb-nav{flex:1;padding:14px 10px;display:flex;flex-direction:column;gap:3px;overflow-y:auto}
.sb-sect-label{font-size:10px;font-weight:800;letter-spacing:2px;color:rgba(250,246,240,.25);padding:0 10px;margin-bottom:8px;text-transform:uppercase}
.sb-item{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:10px;color:rgba(250,246,240,.5);font-size:14px;font-weight:500;width:100%;position:relative;transition:all .2s;white-space:nowrap;text-align:left}
.sb-item:hover{background:var(--sidebar2);color:rgba(250,246,240,.85)}
.sb-item.active{background:var(--primary);color:#fff;font-weight:600}
.sb-item.active::before{content:'';position:absolute;left:-10px;top:50%;transform:translateY(-50%);width:4px;height:24px;border-radius:0 4px 4px 0;background:rgba(255,255,255,.6)}
.sb-emoji{font-size:16px;width:22px;text-align:center;flex-shrink:0}
.sb-label{flex:1}
.sb-pip{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.8);margin-left:auto}
.sb-foot{padding:12px 10px;border-top:1px solid rgba(255,255,255,.06)}
.sb-logout{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:10px;color:rgba(250,246,240,.4);width:100%;transition:all .2s;white-space:nowrap}
.sb-logout:hover{background:rgba(220,38,38,.2);color:#FCA5A5}

.dash-main{flex:1;display:flex;flex-direction:column;overflow:hidden;min-width:0}
.topbar{height:var(--topbar);background:var(--card);border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;padding:0 24px;gap:16px;flex-shrink:0;box-shadow:0 1px 0 var(--border)}
.tb-left{display:flex;align-items:center;gap:14px}
.menu-btn{width:38px;height:38px;border-radius:9px;background:var(--primary-l);color:var(--primary);font-size:18px;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;transition:all .2s;font-weight:700;flex-shrink:0}
.menu-btn:hover{background:var(--primary);color:#fff}
.tb-title{font-family:var(--font-h);font-size:20px;font-weight:700;color:var(--text);line-height:1.2}
.tb-date{font-size:12px;color:var(--text3)}
.tb-right{display:flex;align-items:center;gap:12px}
.tb-clock{font-size:13px;font-weight:600;color:var(--text2);background:var(--bg);padding:6px 12px;border-radius:8px;border:1px solid var(--border);white-space:nowrap}

.search-bar{display:flex;align-items:center;gap:8px;background:var(--bg);border:1.5px solid var(--border);border-radius:10px;padding:0 12px;height:38px;min-width:220px;transition:all .2s}
.search-bar:focus-within{border-color:var(--primary);box-shadow:0 0 0 3px rgba(232,98,26,.08)}
.si{font-size:14px;flex-shrink:0}
.si-input{flex:1;font-size:14px;color:var(--text);min-width:0}
.si-input::placeholder{color:var(--text3)}
.si-clear{font-size:12px;color:var(--text3);background:none;border:none;cursor:pointer;padding:0;transition:color .15s}
.si-clear:hover{color:var(--red)}

.ai-btn{display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:9px;background:linear-gradient(135deg,#7C3AED,#DB2777);color:#fff;font-size:13px;font-weight:600;border:none;cursor:pointer;transition:all .2s;white-space:nowrap}
.ai-btn:hover{transform:translateY(-1px);box-shadow:0 6px 18px rgba(124,58,237,.4)}
.ai-btn-label{display:none}
@media(min-width:900px){.ai-btn-label{display:inline}}

.notif-wrap{position:relative}
.notif-btn{width:38px;height:38px;border-radius:9px;background:var(--bg);border:1.5px solid var(--border);font-size:18px;display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;transition:all .2s}
.notif-btn:hover,.notif-btn.active{background:var(--primary-l);border-color:var(--primary)}
.notif-badge{position:absolute;top:-4px;right:-4px;width:17px;height:17px;border-radius:50%;background:var(--red);color:#fff;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid var(--card)}
.notif-panel{position:absolute;top:calc(100% + 10px);right:0;width:320px;background:var(--card);border-radius:var(--radius);border:1px solid var(--border);box-shadow:var(--shadow-lg);z-index:500;animation:fadeDown .2s var(--ease)}
@keyframes fadeDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
.np-head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--border)}
.np-title{font-weight:700;font-size:14px;color:var(--text)}
.np-sub{font-size:12px;color:var(--primary);font-weight:600}
.np-list{max-height:280px;overflow-y:auto}
.np-item{display:flex;align-items:flex-start;gap:10px;padding:12px 16px;border-bottom:1px solid var(--border);transition:background .15s;cursor:default}
.np-item:last-child{border-bottom:none}
.np-item:hover{background:var(--bg)}
.np-item.read{opacity:.6}
.np-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:4px}
.np-item.alert .np-dot{background:var(--red)}
.np-item.info .np-dot{background:var(--primary)}
.np-item.success .np-dot{background:var(--green)}
.np-text{font-size:13px;color:var(--text);line-height:1.5}
.np-time{font-size:11px;color:var(--text3);margin-top:3px}

.dash-content{flex:1;overflow-y:auto;padding:24px;scroll-behavior:smooth}
.dash-content::-webkit-scrollbar{width:6px}
.dash-content::-webkit-scrollbar-track{background:transparent}
.dash-content::-webkit-scrollbar-thumb{background:var(--border);border-radius:10px}

.avatar{border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;letter-spacing:-.5px;flex-shrink:0}

.home-wrap{display:flex;flex-direction:column;gap:22px;animation:fadeUp .35s var(--ease)}
.greeting-card{background:var(--sidebar);border-radius:var(--radius);padding:36px 40px;display:flex;align-items:center;justify-content:space-between;position:relative;overflow:hidden;min-height:200px}
.gc-content{position:relative;z-index:1;max-width:58%}
.gc-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 14px;background:rgba(232,98,26,.2);border:1px solid rgba(232,98,26,.35);border-radius:40px;color:var(--primary);font-size:12px;font-weight:700;margin-bottom:14px;letter-spacing:.5px}
.gc-name{font-family:var(--font-h);font-size:clamp(22px,2.5vw,32px);color:#FAF6F0;font-weight:700;margin-bottom:10px}
.gc-sub{font-size:14px;color:rgba(250,246,240,.65);line-height:1.7;margin-bottom:20px}
.gc-sub strong{color:var(--primary)}
.gc-actions{display:flex;gap:10px;flex-wrap:wrap}
.gc-btn{padding:10px 20px;border-radius:9px;font-size:14px;font-weight:700;border:none;cursor:pointer;transition:all .2s}
.gc-btn.primary{background:var(--primary);color:#fff}
.gc-btn.primary:hover{background:var(--primary-d);transform:translateY(-1px);box-shadow:0 6px 20px rgba(232,98,26,.4)}
.gc-btn.secondary{background:rgba(124,58,237,.2);color:#C4B5FD;border:1px solid rgba(124,58,237,.3)}
.gc-btn.secondary:hover{background:rgba(124,58,237,.3)}
.gc-art{position:absolute;right:36px;top:50%;transform:translateY(-50%)}
.gc-orb{position:absolute;border-radius:50%;filter:blur(30px)}
.gc-orb-0{width:180px;height:180px;background:rgba(232,98,26,.2);top:-90px;left:-90px}
.gc-orb-1{width:120px;height:120px;background:rgba(124,58,237,.15);bottom:-40px;right:0}
.gc-orb-2{width:80px;height:80px;background:rgba(5,150,105,.1);top:20px;right:50px}
.gc-emoji{font-size:80px;position:relative;z-index:1;animation:floatBob 3s ease-in-out infinite;display:block}
@keyframes floatBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-12px) rotate(3deg)}}

.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.stat-card{background:var(--card);border-radius:var(--radius);padding:20px;box-shadow:var(--card-shadow);border:1px solid var(--border);cursor:pointer;position:relative;overflow:hidden;animation:fadeUp .4s var(--ease) both;transition:transform .2s,box-shadow .2s}
.stat-card::before{content:'';position:absolute;inset:0;background:var(--sb);opacity:0;transition:opacity .2s}
.stat-card:hover{transform:translateY(-4px);box-shadow:0 12px 40px rgba(0,0,0,.1)}
.stat-card:hover::before{opacity:.04}
.sc-icon{width:44px;height:44px;border-radius:12px;background:var(--sb);display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:14px}
.sc-val{font-family:var(--font-h);font-size:36px;font-weight:800;color:var(--sc);line-height:1;margin-bottom:6px}
.sc-label{font-size:13px;color:var(--text3);font-weight:500}
.sc-arrow{position:absolute;top:18px;right:18px;font-size:18px;color:var(--border);transition:color .2s,transform .2s}
.stat-card:hover .sc-arrow{color:var(--sc);transform:translateX(3px)}

.home-cols{display:grid;grid-template-columns:1fr 280px;gap:20px}
.home-col{display:flex;flex-direction:column;gap:0}
.panel-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.panel-title{font-family:var(--font-h);font-size:18px;font-weight:600;color:var(--text)}
.see-all{color:var(--primary);font-size:13px;font-weight:600;background:none;border:none;cursor:pointer;transition:opacity .15s}
.see-all:hover{opacity:.7}
.live-classes{display:flex;flex-direction:column;gap:10px}
.lcc{display:flex;align-items:center;justify-content:space-between;gap:14px;background:var(--card);border-radius:var(--radius-sm);padding:14px 18px;border:1px solid var(--border);border-left:3px solid var(--cc);box-shadow:var(--card-shadow);transition:transform .2s}
.lcc:hover{transform:translateX(4px)}
.lcc-left{display:flex;align-items:center;gap:14px}
.lcc-icon{font-size:26px}
.lcc-name{font-size:14px;font-weight:600;color:var(--text);margin-bottom:3px}
.lcc-meta{font-size:12px;color:var(--text3)}
.lcc-right{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.lcc-timer{font-size:12px;color:var(--text3);font-weight:500}
.live-dot{font-size:11px;font-weight:800;color:var(--green);background:#ECFDF5;padding:3px 9px;border-radius:20px;letter-spacing:.5px;animation:blink 2s infinite}

.mini-schedule{display:flex;flex-direction:column;gap:8px}
.ms-item{display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--card);border-radius:var(--radius-sm);border:1px solid var(--border);box-shadow:var(--card-shadow)}
.ms-item.missed{border-left:3px solid var(--red);background:#FFFBFB}
.ms-icon{font-size:22px}
.ms-body{flex:1}
.ms-name{font-size:13px;font-weight:600;color:var(--text)}
.ms-meta{font-size:12px;color:var(--text3);margin-top:2px}
.ms-badge{font-size:11px;font-weight:700;padding:3px 9px;border-radius:20px}
.ms-badge.scheduled{background:#ECFDF5;color:var(--green)}
.ms-badge.missed{background:#FEF2F2;color:var(--red)}

.att-donut-wrap{display:flex;justify-content:center;margin:12px 0}
.att-donut{width:130px;height:130px}
.donut-pct{font-family:var(--font-h);font-size:22px;font-weight:800;fill:var(--text)}
.donut-sub{font-size:10px;fill:var(--text3);font-family:var(--font)}
.att-bands{display:flex;flex-direction:column;gap:10px}
.att-band{display:flex;align-items:center;gap:8px}
.ab-left{display:flex;align-items:center;gap:6px;min-width:80px}
.ab-name{font-size:12px;font-weight:500;color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ab-bar{flex:1;height:5px;background:var(--border);border-radius:100px;overflow:hidden}
.ab-fill{height:100%;border-radius:100px;transition:width 1.2s var(--ease)}
.ab-pct{font-size:11px;font-weight:700;min-width:30px;text-align:right}

.section-wrap{display:flex;flex-direction:column;gap:22px;animation:fadeUp .3s var(--ease)}
.sw-header{display:flex;align-items:flex-start;justify-content:space-between}
.sw-title{font-family:var(--font-h);font-size:26px;font-weight:700;color:var(--text);margin-bottom:4px}
.sw-sub{font-size:14px;color:var(--text3)}.red{color:var(--red);font-weight:600}
.live-chip{background:#ECFDF5;color:var(--green);font-size:12px;font-weight:800;padding:8px 16px;border-radius:40px;border:1.5px solid rgba(5,150,105,.25);letter-spacing:.5px;animation:blink 2s infinite}
.tip-bar{display:flex;align-items:center;gap:10px;padding:13px 18px;background:#FFF9F5;border:1px solid rgba(232,98,26,.15);border-radius:var(--radius-sm);font-size:13px;color:var(--text2)}

.ongoing-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:20px}
.oc{background:var(--card);border-radius:var(--radius);padding:26px;box-shadow:var(--card-shadow);border:1px solid var(--border);position:relative;overflow:hidden;animation:fadeUp .4s var(--ease) both;transition:transform .2s,box-shadow .2s;display:flex;flex-direction:column;gap:0}
.oc::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:var(--cc)}
.oc:hover{transform:translateY(-5px);box-shadow:0 16px 48px rgba(0,0,0,.1)}
.oc-ribbon{position:absolute;top:0;right:0;width:0;height:0;border-style:solid;border-width:0 50px 50px 0;border-color:transparent var(--cc) transparent transparent;opacity:.15}
.oc-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.oc-icon{width:54px;height:54px;border-radius:14px;background:rgba(0,0,0,.04);display:flex;align-items:center;justify-content:center;font-size:28px}
.oc-badge{font-size:11px;font-weight:800;color:var(--green);background:#ECFDF5;padding:5px 12px;border-radius:40px;border:1.5px solid rgba(5,150,105,.2);letter-spacing:.5px;animation:blink 2s infinite}
.oc-name{font-family:var(--font-h);font-size:22px;font-weight:700;color:var(--text);margin-bottom:4px}
.oc-grade{font-size:14px;color:var(--text3);font-weight:500;margin-bottom:16px}
.oc-metas{display:flex;flex-direction:column;gap:5px;margin-bottom:16px}
.oc-meta{font-size:13px;color:var(--text2)}
.oc-progress{height:5px;background:var(--border);border-radius:100px;overflow:hidden;margin-bottom:18px}
.oc-prog-fill{height:100%;background:var(--cc);border-radius:100px;transition:width 1s var(--ease)}
.start-btn{width:100%;height:46px;border-radius:var(--radius-sm);background:var(--cc);color:#fff;font-size:15px;font-weight:700;border:none;cursor:pointer;transition:opacity .2s,transform .15s,box-shadow .2s}
.start-btn:hover{opacity:.88;transform:translateY(-1px);box-shadow:0 8px 24px rgba(0,0,0,.2)}

.filter-row{display:flex;gap:8px;flex-wrap:wrap}
.filter-btn{display:flex;align-items:center;gap:8px;padding:9px 18px;border-radius:40px;border:1.5px solid var(--border);background:var(--card);color:var(--text2);font-size:13px;font-weight:600;cursor:pointer;transition:all .2s}
.filter-btn:hover{border-color:var(--primary);color:var(--primary)}
.filter-btn.active{background:var(--primary);border-color:var(--primary);color:#fff}
.fc{background:rgba(0,0,0,.1);border-radius:20px;padding:1px 7px;font-size:11px}
.filter-btn.active .fc{background:rgba(255,255,255,.25)}
.upcoming-list{display:flex;flex-direction:column;gap:10px}
.uc{display:flex;align-items:flex-start;gap:16px;background:var(--card);border-radius:var(--radius-sm);padding:18px 22px;border:1px solid var(--border);box-shadow:var(--card-shadow);animation:fadeUp .3s var(--ease) both;transition:transform .2s,box-shadow .2s;border-left:3px solid var(--green)}
.uc:hover{transform:translateX(4px);box-shadow:0 8px 24px rgba(0,0,0,.08)}
.uc.missed{border-left-color:var(--red);background:#FFFBFB}
.uc-icon{font-size:30px;padding-top:2px;flex-shrink:0}
.uc-body{flex:1;min-width:0}
.uc-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;flex-wrap:wrap}
.uc-name{font-size:15px;font-weight:700;color:var(--text)}
.uc-grade{font-size:14px;font-weight:400;color:var(--text3)}
.uc-badge{font-size:12px;font-weight:700;padding:4px 12px;border-radius:20px;white-space:nowrap}
.uc-badge.scheduled{background:#ECFDF5;color:var(--green)}
.uc-badge.missed{background:#FEF2F2;color:var(--red)}
.uc-meta-row{display:flex;gap:18px;font-size:13px;color:var(--text3)}
.missed-alert{margin-top:8px;font-size:12px;color:var(--red);background:#FEF2F2;padding:5px 12px;border-radius:7px;font-weight:500;display:inline-block}
.rescheduled-note{margin-top:8px;font-size:12px;color:var(--green);background:#ECFDF5;padding:5px 12px;border-radius:7px;font-weight:600;display:inline-block}
.reschedule-btn{flex-shrink:0;padding:9px 18px;border-radius:9px;border:1.5px solid var(--border);background:var(--card);color:var(--text2);font-size:13px;font-weight:700;cursor:pointer;transition:all .2s;white-space:nowrap;margin-top:4px}
.reschedule-btn:hover{border-color:var(--primary);color:var(--primary);background:var(--primary-l)}
.reschedule-btn.urgent{border-color:var(--red);color:var(--red);background:#FEF2F2}
.reschedule-btn.urgent:hover{background:var(--red);color:#fff}

.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.45);backdrop-filter:blur(4px);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .2s var(--ease)}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.modal{background:var(--card);border-radius:20px;width:100%;max-width:480px;max-height:90vh;overflow-y:auto;box-shadow:var(--shadow-lg);animation:slideUp .3s var(--spring)}
@keyframes slideUp{from{opacity:0;transform:translateY(30px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
.modal-head{display:flex;align-items:flex-start;justify-content:space-between;padding:24px 24px 0}
.modal-icon{font-size:30px;margin-bottom:6px}
.modal-subject{font-size:13px;color:var(--text3);font-weight:500}
.modal-title{font-family:var(--font-h);font-size:22px;font-weight:700;color:var(--text)}
.modal-close{width:32px;height:32px;border-radius:50%;background:var(--bg);border:none;cursor:pointer;font-size:14px;color:var(--text3);display:flex;align-items:center;justify-content:center;transition:all .15s;flex-shrink:0}
.modal-close:hover{background:var(--red);color:#fff}

.modal-steps{display:flex;align-items:center;gap:0;padding:20px 24px;border-bottom:1px solid var(--border)}
.ms-step{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--text3);cursor:pointer;flex:1}
.ms-step:not(:last-child)::after{content:'›';margin-left:auto;color:var(--border)}
.ms-step.active{color:var(--primary)}
.ms-step.done{color:var(--green)}
.mss-num{width:24px;height:24px;border-radius:50%;background:var(--border);color:var(--text3);font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.ms-step.active .mss-num{background:var(--primary);color:#fff}
.ms-step.done .mss-num{background:var(--green);color:#fff}

.cal-wrap{padding:20px 24px}
.cal-nav{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
.cal-month{font-family:var(--font-h);font-size:17px;font-weight:700;color:var(--text)}
.cal-nav-btn{width:32px;height:32px;border-radius:9px;background:var(--bg);border:1px solid var(--border);cursor:pointer;font-size:16px;font-weight:700;color:var(--text2);transition:all .15s;display:flex;align-items:center;justify-content:center}
.cal-nav-btn:hover{background:var(--primary);color:#fff;border-color:var(--primary)}
.cal-days-head{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin-bottom:6px}
.cal-days-head span{text-align:center;font-size:11px;font-weight:700;color:var(--text3);padding:4px 0;text-transform:uppercase;letter-spacing:.5px}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.cal-day{width:100%;aspect-ratio:1;border-radius:9px;border:1.5px solid transparent;background:none;cursor:pointer;font-size:14px;font-weight:500;color:var(--text);transition:all .15s;display:flex;align-items:center;justify-content:center}
.cal-day:hover:not(:disabled):not(.past){background:var(--primary-l);color:var(--primary);border-color:rgba(232,98,26,.3)}
.cal-day.today{border-color:var(--primary);color:var(--primary);font-weight:800}
.cal-day.selected{background:var(--primary);color:#fff;border-color:var(--primary);font-weight:800;transform:scale(1.05)}
.cal-day.past,.cal-day:disabled{color:var(--border);cursor:not-allowed}
.cal-day.empty{background:none;border:none;cursor:default}
.cal-selected-info{margin-top:14px;padding:10px 14px;background:var(--primary-l);border-radius:9px;font-size:13px;color:var(--primary-d);border:1px solid rgba(232,98,26,.2)}

.time-wrap{padding:20px 24px;display:flex;flex-direction:column;align-items:center;gap:20px}
.time-display{font-family:var(--font-h);font-size:48px;font-weight:800;color:var(--primary);letter-spacing:2px}
.time-pickers{display:flex;align-items:flex-start;gap:16px;width:100%}
.tp-col{display:flex;flex-direction:column;gap:8px;flex:1}
.tp-label{font-size:11px;font-weight:800;color:var(--text3);text-align:center;text-transform:uppercase;letter-spacing:1px}
.tp-list{max-height:180px;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:2px}
.tp-list::-webkit-scrollbar{width:4px}
.tp-list::-webkit-scrollbar-thumb{background:var(--border);border-radius:10px}
.tp-opt{padding:7px 8px;border-radius:8px;border:1.5px solid transparent;background:var(--bg);font-size:14px;font-weight:500;color:var(--text2);cursor:pointer;transition:all .15s;text-align:center}
.tp-opt:hover{border-color:var(--primary);color:var(--primary);background:var(--primary-l)}
.tp-opt.active{background:var(--primary);color:#fff;border-color:var(--primary);font-weight:700}
.tp-sep{font-size:32px;font-weight:800;color:var(--border);padding-top:30px}
.tp-period{display:flex;flex-direction:column;gap:6px;margin-top:2px}
.tp-per-btn{padding:10px;border-radius:9px;border:1.5px solid var(--border);background:var(--bg);font-size:15px;font-weight:700;color:var(--text2);cursor:pointer;transition:all .15s}
.tp-per-btn:hover{border-color:var(--primary);color:var(--primary)}
.tp-per-btn.active{background:var(--primary);color:#fff;border-color:var(--primary)}
.time-next-btn{width:100%;max-width:220px;height:44px;border-radius:10px;background:var(--primary);color:#fff;font-size:15px;font-weight:700;border:none;cursor:pointer;transition:all .2s}
.time-next-btn:hover{background:var(--primary-d);transform:translateY(-1px)}

.confirm-wrap{padding:20px 24px;display:flex;flex-direction:column;gap:16px}
.confirm-card{background:var(--bg);border-radius:14px;padding:20px;border:1px solid var(--border);display:flex;flex-direction:column;gap:14px}
.confirm-icon{font-size:36px;text-align:center}
.confirm-details{display:flex;flex-direction:column;gap:3px}
.cd-label{font-size:11px;font-weight:800;color:var(--text3);text-transform:uppercase;letter-spacing:1px}
.cd-val{font-size:15px;font-weight:600;color:var(--text)}
.confirm-note{padding:12px 16px;background:#FFF9F5;border:1px solid rgba(232,98,26,.2);border-radius:9px;font-size:13px;color:var(--text2)}

.modal-footer{display:flex;align-items:center;justify-content:space-between;padding:16px 24px 24px;gap:10px}
.modal-back-btn{padding:10px 18px;border-radius:9px;border:1.5px solid var(--border);background:none;color:var(--text2);font-size:14px;font-weight:600;cursor:pointer;transition:all .15s}
.modal-back-btn:hover{border-color:var(--text2);background:var(--bg)}
.modal-next-btn{padding:11px 22px;border-radius:9px;background:var(--primary);color:#fff;font-size:14px;font-weight:700;border:none;cursor:pointer;transition:all .2s}
.modal-next-btn:hover:not(:disabled){background:var(--primary-d);transform:translateY(-1px)}
.modal-next-btn:disabled{opacity:.5;cursor:not-allowed}
.modal-confirm-btn{padding:11px 22px;border-radius:9px;background:var(--green);color:#fff;font-size:14px;font-weight:700;border:none;cursor:pointer;transition:all .2s}
.modal-confirm-btn:hover{background:#047857;transform:translateY(-1px);box-shadow:0 6px 18px rgba(5,150,105,.35)}

.ai-panel{background:var(--card);border-radius:20px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;box-shadow:var(--shadow-lg);animation:slideUp .3s var(--spring)}
.aip-head{display:flex;align-items:center;justify-content:space-between;padding:24px 24px 12px}
.aip-title-wrap{display:flex;align-items:center;gap:12px}
.aip-icon{font-size:28px}
.aip-title{font-family:var(--font-h);font-size:22px;font-weight:700}
.aip-sub{font-size:13px;color:var(--text3);padding:0 24px 20px;border-bottom:1px solid var(--border)}
.aip-empty{padding:32px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px}
.aip-empty-icon{font-size:48px}
.aip-empty p{font-size:14px;color:var(--text2);line-height:1.7;max-width:340px}
.aip-gen-btn{padding:12px 28px;border-radius:10px;background:linear-gradient(135deg,#7C3AED,#DB2777);color:#fff;font-size:15px;font-weight:700;border:none;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:8px}
.aip-gen-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 24px rgba(124,58,237,.4)}
.aip-gen-btn:disabled{opacity:.7;cursor:not-allowed}
.aip-insights{padding:20px 24px 24px;display:flex;flex-direction:column;gap:14px}
.aip-card{background:var(--bg);border-radius:14px;padding:18px;border:1px solid var(--border);border-left:3px solid var(--pc);animation:fadeUp .4s var(--ease) both}
.aip-card-head{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.aip-pri{font-size:10px;font-weight:800;padding:3px 9px;border-radius:20px;letter-spacing:.5px;text-transform:uppercase}
.aip-card-title{font-weight:700;font-size:15px;color:var(--text)}
.aip-insight{font-size:14px;color:var(--text2);line-height:1.7;margin-bottom:10px}
.aip-action{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:var(--primary);font-weight:600;background:var(--primary-l);padding:8px 12px;border-radius:8px}
.aip-regen-btn{padding:10px 18px;border-radius:9px;border:1.5px solid var(--border);background:none;font-size:13px;font-weight:600;color:var(--text2);cursor:pointer;transition:all .15s;align-self:flex-end}
.aip-regen-btn:hover:not(:disabled){border-color:var(--primary);color:var(--primary)}

.cv-root{height:100vh;display:flex;flex-direction:column;background:var(--bg);overflow:hidden}
.cv-topbar{background:var(--sidebar);padding:0 24px;display:flex;align-items:center;gap:16px;height:68px;flex-shrink:0;border-bottom:3px solid var(--cc)}
.back-btn{background:rgba(255,255,255,.1);border:none;color:#FAF6F0;border-radius:9px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;white-space:nowrap;flex-shrink:0}
.back-btn:hover{background:rgba(255,255,255,.2)}
.cv-info{display:flex;align-items:center;gap:14px;flex:1;min-width:0}
.cv-ico{font-size:28px}
.cv-name{font-family:var(--font-h);font-size:18px;font-weight:700;color:#FAF6F0}
.cv-meta{font-size:12px;color:rgba(250,246,240,.55);margin-top:2px}
.cv-right{display:flex;align-items:center;gap:10px;flex-shrink:0}
.live-chip-sm{font-size:11px;font-weight:800;color:#4ADE80;background:rgba(74,222,128,.15);padding:5px 12px;border-radius:20px;border:1px solid rgba(74,222,128,.3);letter-spacing:.5px;animation:blink 2s infinite}
.export-btn{padding:8px 14px;border-radius:8px;background:rgba(255,255,255,.1);color:#FAF6F0;font-size:13px;font-weight:600;border:1px solid rgba(255,255,255,.15);cursor:pointer;transition:all .2s;white-space:nowrap}
.export-btn:hover{background:rgba(255,255,255,.2)}

.cv-body{flex:1;overflow-y:auto;padding:22px 24px;display:flex;flex-direction:column;gap:18px}
.cv-body::-webkit-scrollbar{width:6px}
.cv-body::-webkit-scrollbar-thumb{background:var(--border);border-radius:10px}

.cv-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.cvs-card{background:var(--card);border-radius:var(--radius-sm);padding:16px;text-align:center;border:1px solid var(--border);box-shadow:var(--card-shadow)}
.cvs-val{font-family:var(--font-h);font-size:28px;font-weight:800;line-height:1;margin-bottom:5px}
.cvs-label{font-size:12px;color:var(--text3);font-weight:500}

.cv-prog-wrap{display:flex;align-items:center;gap:12px}
.cv-prog-bar{flex:1;height:8px;background:var(--border);border-radius:100px;overflow:hidden}
.cv-prog-fill{height:100%;border-radius:100px;transition:width .8s var(--ease)}
.cv-prog-pct{font-size:13px;font-weight:700;color:var(--text2);min-width:80px;text-align:right}

.cv-controls{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.cv-search{flex:1;min-width:180px}
.cv-btns{display:flex;gap:8px;flex-wrap:wrap}
.mark-btn{padding:9px 16px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;border:1.5px solid;transition:all .2s}
.mark-btn.present{border-color:var(--green);color:var(--green);background:transparent}
.mark-btn.present:hover{background:#ECFDF5}
.mark-btn.absent{border-color:var(--red);color:var(--red);background:transparent}
.mark-btn.absent:hover{background:#FEF2F2}

.bulk-bar{display:flex;align-items:center;gap:10px;padding:10px 16px;background:var(--sidebar);border-radius:var(--radius-sm);flex-wrap:wrap}
.bulk-bar span{font-size:13px;color:rgba(250,246,240,.8);font-weight:600;flex:1}
.bulk-btn{padding:7px 14px;border-radius:7px;font-size:13px;font-weight:700;border:none;cursor:pointer;transition:all .2s}
.bulk-btn.present{background:rgba(5,150,105,.25);color:#4ADE80}
.bulk-btn.absent{background:rgba(220,38,38,.25);color:#FCA5A5}
.bulk-clear{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.1);color:rgba(250,246,240,.6);font-size:12px;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;transition:all .15s}
.bulk-clear:hover{background:rgba(220,38,38,.3);color:#FCA5A5}

.student-table{background:var(--card);border-radius:var(--radius);border:1px solid var(--border);overflow:hidden;box-shadow:var(--card-shadow)}
.st-head{display:grid;grid-template-columns:44px 1fr 80px 1fr 130px;gap:12px;padding:12px 20px;background:#FBF5EE;border-bottom:1px solid var(--border);font-size:11px;font-weight:800;color:var(--text3);text-transform:uppercase;letter-spacing:.8px}
.st-row{display:grid;grid-template-columns:44px 1fr 80px 1fr 130px;gap:12px;padding:13px 20px;border-bottom:1px solid var(--border);align-items:center;animation:fadeIn .3s var(--ease) both;transition:background .15s}
.st-row:last-child{border-bottom:none}
.st-row:hover{background:#FBF5EE}
.st-row.absent{background:#FFFAFA}
.st-row.sel{background:rgba(232,98,26,.04);outline:1px solid rgba(232,98,26,.2)}
.st-check{display:flex;align-items:center;justify-content:center;cursor:pointer}
.check-box{width:18px;height:18px;border-radius:5px;border:1.5px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;transition:all .15s;background:var(--card);color:#fff}
.check-box.checked{background:var(--primary);border-color:var(--primary)}
.st-student{display:flex;align-items:center;gap:10px}
.st-name{font-size:14px;font-weight:600;color:var(--text)}
.st-roll{font-size:13px;color:var(--text3);font-weight:500}
.st-hist{display:flex;align-items:center;gap:8px}
.hist-bar{flex:1;height:6px;background:var(--border);border-radius:100px;overflow:hidden;max-width:80px}
.hist-fill{height:100%;border-radius:100px;transition:width 1s var(--ease)}
.hist-pct{font-size:12px;font-weight:700;min-width:34px;text-align:right}

/* ── ATTENDANCE RECT BUTTON (replaces toggle) ── */
.st-toggle-cell{display:flex;align-items:center;justify-content:flex-start}
.att-rect-btn{
  padding:7px 0;
  width:100px;
  border-radius:7px;
  border:none;
  cursor:pointer;
  font-size:13px;
  font-weight:700;
  letter-spacing:.3px;
  color:#fff;
  transition:background-color .2s ease, transform .1s ease, box-shadow .2s ease;
  text-align:center;
}
.att-rect-btn[data-present="true"]{
  background:#059669;
}
.att-rect-btn[data-present="true"]:hover{
  background:#047857;
  transform:translateY(-1px);
  box-shadow:0 4px 14px rgba(5,150,105,.35);
}
.att-rect-btn[data-present="false"]{
  background:#DC2626;
}
.att-rect-btn[data-present="false"]:hover{
  background:#B91C1C;
  transform:translateY(-1px);
  box-shadow:0 4px 14px rgba(220,38,38,.35);
}

.cv-footer{display:flex;align-items:center;justify-content:space-between;padding-top:2px;flex-wrap:wrap;gap:10px}
.cv-foot-info{font-size:13px;color:var(--text3)}
.save-btn{padding:12px 28px;border-radius:var(--radius-sm);background:var(--primary);color:#fff;font-size:14px;font-weight:700;border:none;cursor:pointer;transition:all .2s}
.save-btn:hover{background:var(--primary-d);transform:translateY(-1px);box-shadow:0 6px 18px rgba(232,98,26,.38)}
.save-btn.saved{background:var(--green)}

.att-avg-badge{background:var(--primary);color:#fff;border-radius:var(--radius-sm);padding:12px 22px;text-align:center}
.aab-val{font-family:var(--font-h);font-size:30px;font-weight:800;display:block}
.aab-lab{font-size:12px;opacity:.85}
.att-risk-row{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.risk-card{background:var(--card);border-radius:var(--radius-sm);padding:20px;text-align:center;border:1px solid var(--border);box-shadow:var(--card-shadow)}
.risk-card.good{border-top:3px solid var(--green)}
.risk-card.warn{border-top:3px solid var(--amber)}
.risk-card.risk{border-top:3px solid var(--red)}
.rc-val{font-family:var(--font-h);font-size:32px;font-weight:800;margin-bottom:6px}
.risk-card.good .rc-val{color:var(--green)}
.risk-card.warn .rc-val{color:var(--amber)}
.risk-card.risk .rc-val{color:var(--red)}
.rc-lab{font-size:13px;color:var(--text3);font-weight:500}
.sort-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.sort-lbl{font-size:13px;color:var(--text3);font-weight:500}
.sort-btn{padding:7px 14px;border-radius:8px;border:1.5px solid var(--border);background:var(--card);color:var(--text2);font-size:13px;font-weight:600;cursor:pointer;transition:all .2s}
.sort-btn.active{border-color:var(--primary);color:var(--primary);background:var(--primary-l)}
.att-table{background:var(--card);border-radius:var(--radius);border:1px solid var(--border);overflow:hidden;box-shadow:var(--card-shadow)}
.att-th{display:grid;grid-template-columns:1fr 70px 90px 1fr 110px;gap:12px;padding:12px 20px;background:#FBF5EE;border-bottom:1px solid var(--border);font-size:11px;font-weight:800;color:var(--text3);text-transform:uppercase;letter-spacing:.8px}
.att-tr{display:grid;grid-template-columns:1fr 70px 90px 1fr 110px;gap:12px;padding:14px 20px;border-bottom:1px solid var(--border);align-items:center;animation:fadeUp .35s var(--ease) both;transition:background .15s}
.att-tr:last-child{border-bottom:none}
.att-tr:hover{background:#FBF5EE}
.att-student{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600;color:var(--text)}
.att-roll{font-size:13px;color:var(--text3)}
.att-count{font-size:13px;color:var(--text2);font-weight:500}
.att-prog{display:flex;align-items:center;gap:8px}
.ap-bar{flex:1;height:6px;background:var(--border);border-radius:100px;overflow:hidden}
.ap-fill{height:100%;border-radius:100px;transition:width 1.2s var(--ease)}
.ap-pct{font-size:12px;font-weight:700;min-width:34px;text-align:right}
.att-status{font-size:12px;font-weight:700;padding:4px 10px;border-radius:20px}
.att-status.on-track{background:#ECFDF5;color:var(--green)}
.att-status.warning{background:#FFFBEB;color:var(--amber)}
.att-status.at-risk{background:#FEF2F2;color:var(--red)}

.toast-stack{position:fixed;bottom:24px;right:24px;display:flex;flex-direction:column;gap:10px;z-index:9999;pointer-events:none}
.toast{display:flex;align-items:center;gap:10px;padding:13px 18px;border-radius:12px;font-size:14px;font-weight:500;box-shadow:var(--shadow-lg);min-width:260px;max-width:360px;animation:toastPop .4s var(--spring) both;pointer-events:all}
.toast.t-success{background:#17100A;color:#FAF6F0}
.toast.t-error{background:#7F1D1D;color:#FEF2F2}
.toast.t-info{background:#1E3A5F;color:#EFF6FF}
.t-ico{font-size:16px;flex-shrink:0}
@keyframes toastPop{from{opacity:0;transform:translateX(50px) scale(.9)}to{opacity:1;transform:translateX(0) scale(1)}}

.empty{text-align:center;padding:60px 20px;color:var(--text3)}
.empty-ico{font-size:48px;margin-bottom:12px}

@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}

@media(max-width:1200px){
  .stats-grid{grid-template-columns:repeat(2,1fr)}
  .home-cols{grid-template-columns:1fr}
  .home-col.side{display:none}
}
@media(max-width:768px){
  .login-left{display:none}
  .login-right{padding:24px}
  .topbar{padding:0 14px;gap:10px}
  .search-bar{min-width:0;flex:1}
  .tb-clock{display:none}
  .dash-content{padding:16px}
  .stats-grid{grid-template-columns:1fr 1fr;gap:10px}
  .ongoing-grid{grid-template-columns:1fr}
  .cv-stats{grid-template-columns:repeat(2,1fr)}
  .st-head,.st-row{grid-template-columns:36px 1fr 70px 120px}
  .st-head span:nth-child(3),.st-row .st-roll{display:none}
  .att-th,.att-tr{grid-template-columns:1fr 60px 1fr 90px}
  .att-th span:nth-child(3),.att-tr .att-count{display:none}
  .greeting-card{padding:24px 20px}
  .gc-art{display:none}
  .gc-content{max-width:100%}
  .cv-topbar{padding:0 14px;gap:10px}
  .cv-body{padding:16px}
  .cv-controls{flex-direction:column;align-items:stretch}
  .cv-btns{justify-content:flex-start}
  .att-risk-row{grid-template-columns:1fr 1fr 1fr}
  .filter-row{overflow-x:auto;flex-wrap:nowrap}
  .modal{margin:0;border-radius:20px 20px 0 0;position:fixed;bottom:0;max-height:95vh}
  .modal-backdrop{align-items:flex-end;padding:0}
  .ai-panel{margin:0;border-radius:20px 20px 0 0;position:fixed;bottom:0;max-height:95vh}
}
@media(max-width:480px){
  .stats-grid{grid-template-columns:1fr 1fr}
  .cv-stats{grid-template-columns:1fr 1fr}
  .att-risk-row{grid-template-columns:1fr}
  .tb-right .search-bar{display:none}
  .filter-btn{padding:8px 12px;font-size:12px}
  .uc{flex-wrap:wrap}
  .reschedule-btn{width:100%}
}
`;
