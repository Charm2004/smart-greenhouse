import { Router } from "express";
import { createToken } from "../auth.js";
const r = Router();

r.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  if (email && password) {
    const token = createToken({ id: "u1", email });
    return res.json({ token });
  }
  return res.status(400).json({ error: "Missing credentials" });
});

export default r;
