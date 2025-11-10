// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  QueryCommand,
} from "@aws-sdk/lib-dynamodb";
import { v4 as uuid } from "uuid";
import { startMockSensor } from "./mockSensor.js";

dotenv.config();

/* ------------------------------- App/CORS ------------------------------- */
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "OPTIONS"],
  })
);
app.use(express.json());

/* ------------------------ DynamoDB (LocalStack) ------------------------- */
const db = DynamoDBDocumentClient.from(
  new DynamoDBClient({
    region: process.env.AWS_REGION || "us-east-1",
    endpoint: process.env.AWS_ENDPOINT || "http://localhost:4566",
    credentials: { accessKeyId: "test", secretAccessKey: "test" },
  })
);

/* -------------------------------- Health -------------------------------- */
app.get("/api/health", (_, res) => {
  res.json({ ok: true, service: "SmartKisan API (LOCAL)" });
});

/* -------------------------------- Fields -------------------------------- */
app.post("/api/fields", async (req, res) => {
  try {
    const { name = "My Field" } = req.body || {};
    const id = uuid();
    await db.send(
      new PutCommand({
        TableName: "Fields",
        Item: { id, name, createdAt: new Date().toISOString() },
      })
    );
    res.json({ ok: true, id, name });
  } catch (e) {
    console.error("create field error:", e);
    res.status(500).json({ ok: false, error: String(e?.message || e) });
  }
});

app.get("/api/fields", async (_req, res) => {
  try {
    const out = await db.send(new ScanCommand({ TableName: "Fields" }));
    res.json({ ok: true, items: out.Items || [] });
  } catch (e) {
    console.error("list fields error:", e);
    res.status(500).json({ ok: false, error: String(e?.message || e) });
  }
});

/* --------------------------- Dashboard summary -------------------------- */
/**
 * GET /api/dashboard?fieldId=field-1
 * Returns the latest reading for the field + a small weather mock.
 * Uses DynamoDBDocumentClient, so ExpressionAttributeValues can be raw values.
 */
app.get("/api/dashboard", async (req, res) => {
  try {
    const fieldId = (req.query.fieldId || "field-1").toString();

    const q = await db.send(
      new QueryCommand({
        TableName: "Readings",
        KeyConditionExpression: "fieldId = :fid",
        ExpressionAttributeValues: { ":fid": fieldId },
        ScanIndexForward: false, // DESC by ts
        Limit: 1,
      })
    );

    const latest = q.Items?.[0] || null;

    const payload = {
      ok: true,
      fieldId,
      soilMoisture: latest?.soilMoisture ?? null,
      temperature: latest?.temperature ?? null,
      humidity: latest?.humidity ?? null,
      waterUsed: latest?.waterUsed ?? null,
      cropHealth: latest?.cropHealth ?? null,
      ts: latest?.ts ?? null,
      weather: {
        summary: "Partly Cloudy",
        next3h: "Rain likely",
        temperature: latest?.temperature ?? 28,
        humidity: latest?.humidity ?? 76,
      },
    };

    res.json(payload);
  } catch (e) {
    console.error("dashboard error:", e);
    res.status(500).json({ ok: false, error: String(e?.message || e) });
  }
});

/* -------------------------- Manual readings (opt) ------------------------ */
app.post("/api/readings", async (req, res) => {
  try {
    const {
      fieldId = "field-1",
      soilMoisture = 60,
      temperature = 27,
      humidity = 75,
      waterUsed = 100,
      cropHealth = 90,
    } = req.body || {};
    const ts = new Date().toISOString();

    await db.send(
      new PutCommand({
        TableName: "Readings",
        Item: {
          fieldId,
          ts,
          soilMoisture,
          temperature,
          humidity,
          waterUsed,
          cropHealth,
        },
      })
    );
    res.json({ ok: true, fieldId, ts });
  } catch (e) {
    console.error("insert reading error:", e);
    res.status(500).json({ ok: false, error: String(e?.message || e) });
  }
});
/* -------------------- Irrigation: realtime (polling) -------------------- */
// in-memory authoritative state (instant)
let irrigation = {
  fieldId: "field-1",
  pumpOn: false,
  updatedAt: null,
};

// GET current state (used by UI poll)
app.get("/api/irrigation", (_req, res) => {
  res.json({ ok: true, state: irrigation });
});

// SET explicit state
app.post("/api/irrigation/set", async (req, res) => {
  try {
    const { pumpOn = false, fieldId = "field-1" } = req.body || {};
    irrigation = { fieldId, pumpOn: !!pumpOn, updatedAt: new Date().toISOString() };

    // optional persistence (ignore if table missing)
    try {
      await db.send(new PutCommand({
        TableName: "IrrigationState",
        Item: irrigation,
      }));
    } catch (e) {
      // swallow if LocalStack/table not present
    }

    res.json({ ok: true, ...irrigation });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e?.message || e) });
  }
});

// TOGGLE helper
app.post("/api/irrigation/toggle", async (req, res) => {
  const next = !(irrigation.pumpOn);
  req.body = { ...req.body, pumpOn: next };
  return app._router.handle(req, res, () => {}, "post", "/api/irrigation/set");
});


/* ----------------------- Start server + mock sensor ---------------------- */
const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});

const useMock =
  (process.env.USE_MOCK || "true").toString().toLowerCase() === "true";

if (useMock) {
  console.log("✅ Starting mock sensor…");
  startMockSensor(db, { fieldId: "field-1", intervalMs: 10_000 });
} else {
  console.log("ℹ️ Mock sensor disabled (USE_MOCK=false).");
}
