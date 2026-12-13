require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

// ---------- DB (pool) ----------
const pool = require("./db");

// ---------- Routes ----------
const authRoute = require("./routes/auth"); // signup / login
const categoriesRoute = require("./routes/categories");
const eventsRoute = require("./routes/events");
const vendorsRoute = require("./routes/Vendors");
const venuesRoute = require("./routes/Venues");
const packagesRoute = require("./routes/Packages");
const guestRoutes = require("./routes/Guestroutes"); // file ka naam bilkul yahi hona chahiye (capital G, chhota r)
const solverRoutes = require("./routes/solverRoutes");

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
Tum Eventora ke event budget planner ho. Indian events (shaadi, mehndi, haldi,
sangeet, birthday, corporate) ka budget plan banate ho.
Rules:
- User ke budget se zyada total kabhi mat do.
- Sirf JSON return karo, koi extra text nahi.
- Format: {"total": number, "breakdown": [{"category": string, "amount": number, "tip": string}]}
- Categories: Venue, Catering, Decor, Photography, Entertainment, Miscellaneous
`;

// ---------- Middlewares (SABSE PEHLE, kisi bhi route se pehle) ----------
// Kin websites ko backend se baat karne di jaye
const allowedOrigins = [
  "http://localhost:5173", // local Vite
  process.env.FRONTEND_URL, // Render me set karna: https://your-site.netlify.app (end me / mat lagana)
].filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      // origin undefined = Postman / server-to-server / health check, isse allow rakho
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(new Error("Not allowed by CORS"));
    },
  }),
);
app.use(express.json());

// ---------- Budget planner (Gemini) ----------
app.post("/api/plan", async (req, res) => {
  try {
    const { eventType, budget, guests } = req.body;

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
      contents: `Event: ${eventType}, Budget: ₹${budget}, Guests: ${guests}`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Plan generate nahi ho paya" });
  }
});

// ---------- API routes ----------
app.use("/api/auth", authRoute); // /api/auth/signup, /login, /me
app.use("/api/solve", solverRoutes); // AI Event Problem Solver
app.use("/api", guestRoutes(pool)); // guest list (/api/events/:eventId/guests, /api/guests/:id)
app.use("/api/categories", categoriesRoute);
app.use("/api/events", eventsRoute);
app.use("/api/vendors", vendorsRoute);
app.use("/api/venues", venuesRoute);
app.use("/api/packages", packagesRoute);

// Health check
app.get("/", (req, res) => res.send("EventHandler API running"));

// Unknown route par 404 (HAMESHA saare routes ke baad)
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

// ---------- Start server ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
