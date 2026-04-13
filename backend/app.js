const leaderboardRoutes = require("./routes/leaderboardRoutes")
const billRoutes = require("./routes/billRoutes")
const predictRoutes = require("./routes/predictRoutes")
const carbonRoutes = require("./routes/carbonRoutes")
const rechargeRoutes = require("./routes/rechargeRoutes")
const transactionRoutes = require("./routes/transactionRoutes")
const express = require("express")
const cors = require("cors")

const app = express()
const authRoutes = require("./routes/authRoutes")



app.use(cors())
app.use(express.json())

app.get("/", (req,res)=>{
    res.send("Carbon Pay API running")
})
app.use("/api/auth", authRoutes)
app.use("/api/recharge", rechargeRoutes)
app.use("/api/transactions", transactionRoutes)
app.use("/api/carbon", carbonRoutes)
app.use("/api/predict", predictRoutes)
app.use("/api/bill", billRoutes)

app.use("/api/leaderboard", leaderboardRoutes)
module.exports = app