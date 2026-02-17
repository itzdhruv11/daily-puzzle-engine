require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const { Pool } = require("pg");

const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // max 10 requests per minute
});

app.use(limiter);

// Create PostgreSQL pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Create Prisma adapter
const adapter = new PrismaPg(pool);

// Initialize Prisma
const prisma = new PrismaClient({
  adapter,
});

const app = express();
app.use(cors());
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// Sync route
app.post("/api/sync", async (req, res) => {
  try {
    console.log("Incoming sync request:", req.body);
    const { userId, date, score, timeTaken } = req.body;

    const today = new Date().toISOString().split("T")[0];

    if (date > today) {
      return res.status(400).json({ error: "Future date not allowed" });
    }

    if (score < 0 || score > 200) {
      return res.status(400).json({ error: "Invalid score range" });
    }

    if (timeTaken < 1000 || timeTaken > 600000) {
      return res.status(400).json({ error: "Invalid completion time" });
    }

    const result = await prisma.dailyScore.upsert({
      where: {
        userId_date: {
          userId,
          date,
        },
      },
      update: {
        score,
        timeTaken,
      },
      create: {
        userId,
        date,
        score,
        timeTaken,
      },
    });

    res.json({ success: true, data: result });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

// 👇 THIS IS REQUIRED
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});
