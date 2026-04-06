const { onRequest } = require("firebase-functions/v2/https");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// Login for CMS Admin
app.post("/api/admin/login", (req, res) => {
  const { password } = req.body;
  const adminPassword = process.env.ADMIN_PASSWORD || "ans-admin-2026";
  
  if (password === adminPassword) {
    res.json({ success: true, message: "Autenticación exitosa" });
  } else {
    res.status(401).json({ success: false, message: "Contraseña incorrecta" });
  }
});

// Important: Do not prefix with /api as Hosting rewrite is already handled
exports.app = onRequest(app);
