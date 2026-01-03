// routes/userRoutes.js
const auth = require("../middlewares/authMiddleware");

router.get("/profile", auth, (req, res) => {
  res.json({ message: "Ini data rahasia", user: req.user });
});
