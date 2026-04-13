const Transaction = require("../models/Transaction")
const { predictCarbonAI } = require("../services/aiService")

// ELECTRICITY BILL
exports.payElectricity = async (req, res) => {

  try {

    const { provider, consumerNumber, amount } = req.body
    const userId = req.user.id

    // Get carbon prediction from AI
    const carbon = await predictCarbonAI("electricity", amount)

    const transaction = new Transaction({
      userId,
      type: "electricity",
      amount,
      provider,
      carbonEmission: carbon
    })

    await transaction.save()

    res.json({
      message: "Electricity bill paid successfully",
      carbonEmission: carbon
    })

  } catch (err) {

    res.status(500).json({ error: err.message })

  }

}



// BROADBAND BILL
exports.payBroadband = async (req, res) => {

  try {

    const { provider, accountNumber, amount } = req.body
    const userId = req.user.id

    // Get carbon prediction from AI
    const carbon = await predictCarbonAI("broadband", amount)

    const transaction = new Transaction({
      userId,
      type: "broadband",
      amount,
      provider,
      carbonEmission: carbon
    })

    await transaction.save()

    res.json({
      message: "Broadband bill paid successfully",
      carbonEmission: carbon
    })

  } catch (err) {

    res.status(500).json({ error: err.message })

  }

}