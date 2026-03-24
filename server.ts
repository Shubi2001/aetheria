import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { PrismaClient } from "@prisma/client";
import session from "express-session";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(session({
  secret: "storytelling-secret-key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
    httpOnly: true,
  }
}));

// API Routes
app.get("/api/stories", async (req, res) => {
  try {
    const stories = await prisma.story.findMany({
      include: { tags: true, reactions: true },
      orderBy: { createdAt: "desc" }
    });
    res.json(stories);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch stories" });
  }
});

app.get("/api/characters", async (req, res) => {
  try {
    const characters = await prisma.character.findMany({
      orderBy: { order: "asc" }
    });
    res.json(characters);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch characters" });
  }
});

app.get("/api/timeline", async (req, res) => {
  try {
    const events = await prisma.timelineEvent.findMany({
      orderBy: { order: "asc" }
    });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch timeline events" });
  }
});

// Auth Routes
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (user && await bcrypt.compare(password, user.password)) {
      (req.session as any).userId = user.id;
      (req.session as any).userRole = user.role;
      res.json({ id: user.id, email: user.email, name: user.name, role: user.role });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});

app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out" });
  });
});

app.get("/api/auth/me", async (req, res) => {
  const userId = (req.session as any).userId;
  if (!userId) return res.status(401).json({ error: "Not authenticated" });
  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user) {
      res.json({ id: user.id, email: user.email, name: user.name, role: user.role });
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
