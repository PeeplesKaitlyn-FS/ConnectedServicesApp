import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import express from "express";
import cors from "cors";
import fetch from "node-fetch";

admin.initializeApp();

const app = express();
app.use(cors({ origin: true }));

// Basic input sanitizer
function toNumber(v: any) {
  const n = Number(v);
  if (Number.isFinite(n)) return n;
  throw new Error("Invalid number");
}

// Weather proxy: /api/weather?lat=..&lon=..
app.get("/api/weather", async (req, res) => {
  try {
    const lat = toNumber(req.query.lat);
    const lon = toNumber(req.query.lon);
    const key = functions.config().owm?.key;
    if (!key) {
      res.status(500).json({ error: "OWM key not configured" });
      return;
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=imperial&appid=${key}`;
    const r = await fetch(url);
    const data = await r.json();
    res.json(data);
  } catch (e: any) {
    res.status(400).json({ error: e.message ?? "Bad Request" });
  }
});

// Example secure echo
app.post("/api/echo", express.json(), (req, res) => {
  res.json({ ok: true, echo: req.body ?? null, ts: Date.now() });
});

export const appHandler = functions.https.onRequest(app);
export const app_ = appHandler; // alias for predictable name

