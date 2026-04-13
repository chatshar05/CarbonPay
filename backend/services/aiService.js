const axios = require("axios")

const predictCarbonAI = async (category, amount) => {

  try {

    const response = await axios.post(
      "http://localhost:8000/predict",
      {
        category,
        amount
      }
    )

    return response.data.predicted_carbon

  } catch (error) {

    console.log("AI prediction error:", error.message)

    return 0

  }

}

module.exports = { predictCarbonAI }