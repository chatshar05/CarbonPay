const express = require("express")
const router = express.Router()

const billController = require("../controllers/billController")
const authMiddleware = require("../middleware/authMiddleware")

// Electricity Bill
router.post("/electricity", authMiddleware, billController.payElectricity)

// Broadband Bill
router.post("/broadband", authMiddleware, billController.payBroadband)

module.exports = router