const Transaction = require("../models/Transaction")
const { calculateCarbon } = require("../utils/carbonCalculator")

// CREATE TRANSACTION
exports.createTransaction = async (req, res) => {

  try {

    const { type, amount, provider } = req.body

    // check token user
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        message: "User not authenticated"
      })
    }

    const userId = req.user.id

    const carbon = calculateCarbon(type, amount)

    const transaction = new Transaction({
      userId,
      type,
      amount,
      provider,
      carbonEmission: carbon
    })

    await transaction.save()

    console.log("Transaction saved:", transaction)

    res.json({
      message: "Transaction saved successfully",
      carbonEmission: carbon
    })

  } catch (err) {

    console.log("Transaction Error:", err)

    res.status(500).json({
      error: err.message
    })

  }

}


// GET USER TRANSACTIONS
exports.getTransactions = async (req, res) => {

  try {

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        message: "User not authenticated"
      })
    }

    const userId = req.user.id

    const transactions = await Transaction
      .find({ userId })
      .sort({ date: -1 })

    res.json(transactions)

  } catch (err) {

    res.status(500).json({
      error: err.message
    })

  }

}