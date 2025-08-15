import { Router } from "express";
import requireAuth from "../middleware/requireAuth.js";
import { getLatest, getRange } from "../dynamo.js";
const r = Router();

r.get("/latest/:deviceId", requireAuth, async (req, res) => {
  try {
    const data = await getLatest(req.params.deviceId);
    res.json(data || {});
  } catch (e) { res.status(500).json({ error: e.message }); }
});

r.get("/range/:deviceId", requireAuth, async (req, res) => {
  try {
    const { from, to } = req.query;
    const data = await getRange(req.params.deviceId, from, to);
    res.json(data);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default r;
