import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ error: "Acceso denegado: Token requerido" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        error: "Acceso denegado: El token ha expirado, inicie sesión nuevamente",
      });
    }
    return res.status(401).json({ error: "Acceso denegado: Token inválido" });
  }
};

export default verifyToken;