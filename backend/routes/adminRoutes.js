import express from "express";
import { adminCredentials } from "../config/admin.js"; // pastikan path relatif benar

const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === adminCredentials.username && password === adminCredentials.password) {
    return res.json({ message: "Login berhasil" });
  } else {
    return res.status(400).json({ message: "Username atau password salah" });
  }
});

export default router;
