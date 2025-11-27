const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ msg: "Acceso denegado. No hay token." });
  }

  try {
    const validToken = token.replace("Bearer ", "");
    const verified = jwt.verify(validToken, process.env.JWT_SECRET);

    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ msg: "Token no válido" });
  }
};
