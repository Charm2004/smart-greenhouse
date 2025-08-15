import { Router } from "express";
import requireAuth from "../middleware/requireAuth.js";
import { publishCommand } from "../iotPublish.js";
const r = Router();

r.post("/:deviceId", requireAuth, async (req, res) => {
  try {
    const { deviceId } = req.params;
    const { fan, pump, light } = req.body || {};
    await publishCommand(deviceId, { fan: !!fan, pump: !!pump, light: !!light }, "command");
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

r.post("/config/:deviceId", requireAuth, async (req, res) => {
  try {
    const { deviceId } = req.params;
    await publishCommand(deviceId, req.body || {}, "config");
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default r;
