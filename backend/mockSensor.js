// backend/mockSensor.js
import { PutCommand } from "@aws-sdk/lib-dynamodb";

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export function startMockSensor(db, {
  fieldId = "field-1",
  intervalMs = 10_000,   // every 10s
} = {}) {
  console.log("✅ Mock sensor starting… (interval:", intervalMs / 1000, "sec)");

  const state = {
    soilMoisture: 62,
    temperature: 27.5,
    humidity: 74,
    waterUsed: 0,
    cropHealth: 91,
  };

  const tick = async () => {
    // drift values
    state.soilMoisture = clamp(state.soilMoisture + (Math.random() * 6 - 3), 25, 95);
    state.temperature  = clamp(state.temperature  + (Math.random() * 0.8 - 0.4), 15, 42);
    state.humidity     = clamp(state.humidity     + (Math.random() * 4 - 2), 35, 92);

    // water used goes up more when moisture is low
    const addWater = Math.max(0, Math.round((80 - state.soilMoisture) / 5) * 10);
    state.waterUsed += addWater;

    // coarse health score
    const idealMoisture = state.soilMoisture >= 55 && state.soilMoisture <= 75;
    const idealTemp     = state.temperature  >= 20 && state.temperature  <= 32;
    state.cropHealth = clamp(state.cropHealth + (idealMoisture && idealTemp ? +1 : -1), 65, 98);

    const ts = new Date().toISOString();
    const item = {
      fieldId,
      ts,
      soilMoisture: Number(state.soilMoisture.toFixed(1)),
      temperature:  Number(state.temperature.toFixed(1)),
      humidity:     Number(state.humidity.toFixed(0)),
      waterUsed:    state.waterUsed,
      cropHealth:   state.cropHealth,
    };

    try {
      await db.send(new PutCommand({ TableName: "Readings", Item: item }));
      console.log("📡 Mock reading ->", item);
    } catch (e) {
      console.error("❌ Failed to write mock reading:", e?.message || e);
    }
  };

  // first write immediately, then on interval
  tick();
  return setInterval(tick, intervalMs);
}
