const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "rahasia_super_aman";

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res
      .status(401)
      .json({ error: "Akses ditolak, token tidak ditemukan." });
  }

  jwt.verify(token, JWT_SECRET, (err, decodedPayload) => {
    if (err) {
      return res
        .status(403)
        .json({ error: "Token tidak valid atau sudah kedaluwarsa." });
    }

    // ✅ gunakan decodedPayload, bukan decoded
    req.user = decodedPayload.user;
    next();
  });
}

module.exports = authenticateToken;
