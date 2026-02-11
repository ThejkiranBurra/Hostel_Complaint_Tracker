export default function auth(req, res, next) {
  const token = req.headers["authorization"];

  if (token === "admin123") {
    next();
  } else {
    return res.status(403).json({ message: "Unauthorized" });
  }
}
