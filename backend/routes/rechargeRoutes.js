const express = require("express")
const router = express.Router()

const rechargeController = require("../controllers/rechargeController")
const authMiddleware = require("../middleware/authMiddleware")

router.post("/mobile", authMiddleware, rechargeController.mobileRecharge)

router.post("/dth", authMiddleware, rechargeController.dthRecharge)

module.exports = router