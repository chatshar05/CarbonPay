const Transaction = require("../models/Transaction")

// GET CARBON STATS
exports.getCarbonStats = async (req, res) => {

try {

const userId = req.user.id

// find all user transactions
const transactions = await Transaction.find({ userId })

// calculate total carbon
let totalCarbon = 0

transactions.forEach(t => {
totalCarbon += t.carbonEmission
})

res.json({
totalCarbon,
transactions: transactions.length
})

} catch (err) {

res.status(500).json({ error: err.message })

}

}