const express = require("express");
const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {
  setup2FA
} = require("../controllers/twofaController");

router.post(
  "/setup",
  authMiddleware,
  setup2FA
);

module.exports = router;