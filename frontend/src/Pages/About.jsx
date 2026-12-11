import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { useAuth } from "../context/AuthContext";

/* ---------- change your details here ---------- */
const BRAND = "Eventora"; // Navbar/Home use Eventora, Auth uses EventHandler. Keep whichever you prefer.
const DEV = {
  name: "Piyush",
  role: "Full Stack & GenAI Developer",
  bio: "Piyush designed and developed this entire platform on his own: a React frontend, a Node/Express backend, a PostgreSQL database and AI features. His goal is to turn the hassle of event planning into a smart, simple and beautiful experience.",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  email: "mailto:yourmail@example.com",
};

// Hero ka background image: apni image ka link ya /public ka path (jaise "/hero.jpg") yahan daalo
const HERO_IMAGE =
  "https://wittysparks.com/wp-content/uploads/2018/09/Business-event-gala.jpg";

const Icon = ({ d, className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d={d} />
  </svg>
);
const ARROW = "M5 12h14M13 6l6 6-6 6";
const SPARK = "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16z";

const STATS = [
  { value: "3", label: "User Roles" },
  { value: "5", label: "AI Tools" },
  { value: "JWT", label: "Secure Login" },
  { value: "24/7", label: "AI Chatbot" },
];

const AI_TOOLS = [
  { icon: "🧠", title: "AI Problem Solver", text: "Instant solutions to your event-related doubts." },
  { icon: "💌", title: "AI Invitation Creator", text: "Beautiful, custom invitations in just a few seconds." },
  { icon: "💰", title: "AI Budget Planner", text: "Smart budget breakdowns and spending advice." },
  { icon: "🛡️", title: "Risk & Backup Planner", text: "Be prepared in advance for unexpected situations." },
  { icon: "🌿", title: "Sustainable Planner", text: "Smart suggestions for eco-friendly events." },
  { icon: "🤖", title: "Chatbot Assistant", text: "Ready to help you on the website at any time." },
];

const FEATURES = [
  { icon: "📅", title: "Event Management", text: "Organize and schedule all your events in one place." },
  { icon: "🎪", title: "Vendors", text: "Find and book vendors like caterers, decorators and photographers." },
  { icon: "🏛️", title: "Venues", text: "Explore the right venue for every occasion." },
  { icon: "📦", title: "Packages", text: "Customizable packages to fit your budget." },
  { icon: "👥", title: "Guest List & RSVP", text: "Manage guests and track RSVPs through an invite link." },
  { icon: "❤️", title: "Wishlist & Bookings", text: "Save your favorites and keep track of your bookings." },
];

const ROLES = [
  { icon: "🙋", title: "Customer", points: ["Explore events, vendors and venues", "Create plans with AI tools", "Manage guest list, wishlist and bookings"], tone: "from-sky-50 border-sky-100" },
  { icon: "🏪", title: "Vendor", points: ["Manage their own dashboard and services", "View incoming bookings", "Reach more customers"], tone: "from-amber-50 border-amber-100" },
  { icon: "🛠️", title: "Admin", points: ["View and manage all users", "Full control over the entire platform", "Monitoring through the admin panel"], tone: "from-violet-50 border-violet-100" },
];

const STEPS = [
  { n: "01", title: "Sign up", text: "Open a free account as a Customer or a Vendor." },
  { n: "02", title: "Explore", text: "Browse events, venues, vendors and packages." },
  { n: "03", title: "Plan with AI", text: "Get your budget, risk plan and invitations created by AI." },
  { n: "04", title: "Book & Celebrate", text: "Book, invite your guests and enjoy." },
];

const STACK = [
  { group: "Frontend", items: ["React (Vite)", "React Router", "Tailwind CSS", "Context API", "Axios"] },
  { group: "Backend", items: ["Node.js", "Express.js", "JWT Auth", "bcrypt", "Role-based access"] },
  { group: "Database", items: ["PostgreSQL", "pg Pool", "SQL queries"] },
  { group: "AI", items: ["Google Gemini API", "Prompt design", "Structured JSON output"] },
];

const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-1.5 bg-sky-50 px-3 py-1 rounded-full ring-1 ring-sky-100 font-medium text-sky-700 text-xs">
    {children}
  </span>
);

const SectionHead = ({ pill, title, text }) => (
  <div className="mx-auto max-w-2xl text-center">
    <Pill>{pill}</Pill>
    <h2 className="mt-4 font-bold text-slate-900 text-3xl sm:text-4xl leading-tight">{title}</h2>
    {text && <p className="mt-3 text-slate-600 text-sm sm:text-base">{text}</p>}
  </div>
);

export default function About() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <main className="bg-gradient-to-b from-sky-100 via-sky-50 to-white pt-16 min-h-screen overflow-hidden">
        {/* ================= HERO ================= */}
        <section className="relative bg-slate-900 px-4 py-20 sm:py-28 overflow-hidden">
          {/* Full background image */}
          <img
            src={HERO_IMAGE}
            alt=""
            aria-hidden="true"
            onError={(e) => (e.target.style.display = "none")}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark overlay taaki text clearly padha ja sake */}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/55 to-slate-950/80" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-sky-950/40 via-transparent to-sky-950/40" />

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur px-3 py-1 rounded-full ring-1 ring-white/30 font-medium text-white text-xs">
              <Icon d={SPARK} className="w-3.5 h-3.5" /> About {BRAND}
            </span>
            <h1 className="mt-6 font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
              Event Planning, <span className="text-sky-300">Made Smarter</span> with AI
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-white/90 text-base sm:text-lg leading-relaxed">
              {BRAND} is an all-in-one platform where you plan events, book vendors and venues, manage guests
              and use AI for budgeting, invitations and risk planning. Everything in one place.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-10">
              <Link
                to={user ? "/solver" : "/signup"}
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 shadow-lg shadow-sky-900/40 px-6 py-3 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 font-semibold text-white text-sm transition hover:-translate-y-0.5 duration-300"
              >
                {user ? "Try AI Tools" : "Get Started Free"}
                <Icon d={ARROW} className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#developer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur px-6 py-3 rounded-full focus:outline-none ring-1 ring-white/40 focus-visible:ring-2 focus-visible:ring-sky-300 font-semibold text-white text-sm transition-colors"
              >
                Meet the Developer
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="relative gap-3 sm:gap-4 grid grid-cols-2 md:grid-cols-4 mx-auto mt-16 max-w-4xl">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur-md p-5 rounded-2xl ring-1 ring-white/25 text-center">
                <p className="font-extrabold text-sky-300 text-3xl">{s.value}</p>
                <p className="mt-1 text-white/80 text-xs sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= MISSION ================= */}
        <section className="px-4 py-10 sm:py-14">
          <div className="items-center gap-8 lg:gap-12 grid lg:grid-cols-2 mx-auto max-w-6xl">
            <div>
              <Pill>🎯 Our Mission</Pill>
              <h2 className="mt-4 font-bold text-slate-900 text-3xl sm:text-4xl leading-tight">
                Making Every Moment Special and Effortless
              </h2>
              <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                Planning an event is often exhausting: finding vendors, managing the budget, remembering every guest.
                {" "}{BRAND} aims to bring this entire process into one place, so you can focus on the memories
                instead of the stress.
              </p>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                We don't use AI just for show. Every AI tool solves a real problem: the right budget,
                the right backup plan and the right invitation, in just a few seconds.
              </p>
            </div>
            <div className="gap-3 sm:gap-4 grid grid-cols-2">
              {[
                ["🛡️", "Verified Vendors", "Trusted and reviewed professionals"],
                ["⚡", "Easy Booking", "Simple, secure and hassle-free"],
                ["📦", "Custom Packages", "Tailored to your budget"],
                ["🎧", "Live Support", "We're right here whenever you need us"],
              ].map(([i, t, d]) => (
                <div key={t} className="bg-white/90 shadow-sm hover:shadow-lg hover:shadow-sky-100 p-4 border border-sky-100 rounded-2xl transition hover:-translate-y-0.5">
                  <span className="flex justify-center items-center bg-sky-50 rounded-full w-11 h-11 text-xl">{i}</span>
                  <h3 className="mt-3 font-semibold text-slate-900 text-sm">{t}</h3>
                  <p className="mt-1 text-slate-500 text-xs leading-snug">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= AI TOOLS ================= */}
        <section className="bg-sky-50/70 px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <SectionHead
              pill="✨ AI Powered"
              title="Let AI Handle the Details"
              text="Smart suggestions and intelligent tools that make planning easier and better."
            />
            <div className="gap-4 grid sm:grid-cols-2 lg:grid-cols-3 mt-10">
              {AI_TOOLS.map((f) => (
                <div key={f.title} className="bg-white shadow-sm hover:shadow-sky-200/60 hover:shadow-xl p-5 border border-sky-100 rounded-2xl transition hover:-translate-y-1 duration-300">
                  <span className="flex justify-center items-center bg-gradient-to-br from-sky-100 to-indigo-100 rounded-xl w-12 h-12 text-2xl">{f.icon}</span>
                  <h3 className="mt-4 font-semibold text-slate-900">{f.title}</h3>
                  <p className="mt-1.5 text-slate-500 text-sm leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= MORE FEATURES ================= */}
        <section className="px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <SectionHead
              pill="🧰 Everything You Need"
              title="One Platform, Complete Planning"
              text="From guest management to vendor coordination, everything in one place."
            />
            <div className="gap-4 grid sm:grid-cols-2 lg:grid-cols-3 mt-10">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex items-start gap-4 bg-white/90 hover:shadow-lg hover:shadow-sky-100 p-5 border border-sky-100 rounded-2xl transition hover:-translate-y-1 duration-300">
                  <span className="flex flex-shrink-0 justify-center items-center bg-sky-50 rounded-lg w-11 h-11 text-xl">{f.icon}</span>
                  <div>
                    <h3 className="font-semibold text-slate-900">{f.title}</h3>
                    <p className="mt-1 text-slate-500 text-sm leading-relaxed">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ROLES ================= */}
        <section className="bg-gradient-to-b from-transparent via-sky-100/60 to-sky-50 px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <SectionHead
              pill="👤 Built for Everyone"
              title="Three Roles, One Platform"
              text="Every user gets a separate and secure experience based on their role."
            />
            <div className="gap-5 grid md:grid-cols-3 mt-10">
              {ROLES.map((r) => (
                <div key={r.title} className={`rounded-2xl border bg-gradient-to-br ${r.tone} to-white p-6 hover:-translate-y-1 hover:shadow-lg transition duration-300`}>
                  <span className="text-3xl">{r.icon}</span>
                  <h3 className="mt-3 font-bold text-slate-900 text-lg">{r.title}</h3>
                  <ul className="space-y-2 mt-3">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-slate-600 text-sm">
                        <span className="mt-0.5 text-emerald-500">✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

      

        {/* ================= TECH STACK ================= */}
        <section className="px-4 pb-14 sm:pb-16">
          <div className="relative bg-gradient-to-br from-sky-900 via-sky-800 to-blue-900 shadow-sky-900/20 shadow-xl mx-auto p-6 sm:p-10 rounded-3xl max-w-6xl overflow-hidden">
            <div aria-hidden="true" className="-top-10 -left-10 absolute bg-cyan-400/20 blur-3xl rounded-full w-48 h-48 pointer-events-none" />
            <div aria-hidden="true" className="right-10 -bottom-12 absolute bg-pink-400/20 blur-3xl rounded-full w-56 h-56 pointer-events-none" />
            <div className="relative text-center">
              <p className="inline-flex bg-white/10 px-3 py-1 rounded-full ring-1 ring-white/20 font-medium text-sky-100 text-xs">⚙️ Under the Hood</p>
              <h2 className="mt-4 font-bold text-white text-3xl sm:text-4xl">Modern Tech Stack</h2>
              <p className="mx-auto mt-2 max-w-xl text-sky-100/80 text-sm">
                Fast, secure and scalable: built with today's best technologies.
              </p>
            </div>
            <div className="relative gap-4 grid sm:grid-cols-2 lg:grid-cols-4 mt-8">
              {STACK.map((g) => (
                <div key={g.group} className="bg-white/10 backdrop-blur p-5 rounded-2xl ring-1 ring-white/15">
                  <h3 className="font-semibold text-white">{g.group}</h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {g.items.map((i) => (
                      <span key={i} className="bg-white/15 px-2.5 py-1 rounded-full text-sky-50 text-xs">{i}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= DEVELOPER ================= */}
        <section id="developer" className="px-4 pb-16 scroll-mt-20">
          <div className="mx-auto max-w-4xl">
            <SectionHead pill="👨‍💻 Behind the Project" title="Meet the Developer" />
            <div className="relative bg-white shadow-sky-200/50 shadow-xl mt-10 border border-sky-100 rounded-3xl overflow-hidden">
              <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 h-24 sm:h-28" />
              <div className="px-6 sm:px-10 pb-8">
                <div className="flex sm:flex-row flex-col sm:items-end gap-4 -mt-12">
                  <span className="flex flex-shrink-0 justify-center items-center bg-gradient-to-br from-amber-300 to-orange-400 shadow-lg rounded-2xl ring-4 ring-white w-24 h-24 font-extrabold text-white text-4xl">
                    {DEV.name.charAt(0)}
                  </span>
                  <div className="sm:pb-1">
                    <h3 className="font-bold text-slate-900 text-2xl">{DEV.name}</h3>
                    <p className="font-medium text-sky-600 text-sm">{DEV.role}</p>
                  </div>
                </div>

                <p className="mt-6 text-slate-600 text-sm sm:text-base leading-relaxed">{DEV.bio}</p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {["React", "Node.js", "Express", "PostgreSQL", "Tailwind", "JWT", "Gemini AI", "REST APIs"].map((s) => (
                    <span key={s} className="bg-sky-50 px-3 py-1 rounded-full ring-1 ring-sky-100 font-medium text-sky-700 text-xs">{s}</span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 mt-7">
                  <a href={DEV.github} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-700 px-5 py-2.5 rounded-lg font-semibold text-white text-sm transition">
                    GitHub
                  </a>
                  <a href={DEV.linkedin} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 px-5 py-2.5 rounded-lg font-semibold text-white text-sm transition">
                    LinkedIn
                  </a>
                  <a href={DEV.email}
                    className="inline-flex items-center gap-2 bg-white hover:bg-sky-50 px-5 py-2.5 rounded-lg ring-1 ring-sky-200 font-semibold text-sky-800 text-sm transition">
                    Email Me
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="px-4 pb-14">
          <div className="flex md:flex-row flex-col md:items-center gap-6 bg-gradient-to-r from-sky-700 to-indigo-700 mx-auto px-6 sm:px-10 py-8 rounded-2xl max-w-6xl text-white">
            <div className="flex-1">
              <h2 className="font-bold text-xl sm:text-2xl">Ready to Plan Your Next Event?</h2>
              <p className="mt-1 max-w-xl text-white/80 text-sm">
                Join {BRAND} today and turn your idea into an unforgettable moment.
              </p>
            </div>
            <Link
              to={user ? "/" : "/signup"}
              className="group inline-flex justify-center items-center gap-2 bg-white hover:bg-sky-50 px-6 py-3 rounded-lg font-semibold text-sky-800 text-sm whitespace-nowrap transition-colors"
            >
              {user ? "Continue Planning" : "Get Started for Free"}
              <Icon d={ARROW} className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}