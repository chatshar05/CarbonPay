const Transaction = require("../models/Transaction")
const { calculateCarbon } = require("../utils/carbonCalculator")

// MOBILE RECHARGE
exports.mobileRecharge = async (req,res)=>{

try{

const {number, operator, amount} = req.body
const userId = req.user.id

const carbon = calculateCarbon("telecom", amount)

const transaction = new Transaction({

userId,
type:"mobile",
amount,
operator,
number,
carbonEmission:carbon

})

await transaction.save()

res.json({

message:"Mobile recharge successful",
carbonEmission:carbon

})

}catch(err){

res.status(500).json({error:err.message})

}

}



// DTH RECHARGE
exports.dthRecharge = async (req,res)=>{

try{

const {provider, subscriberID, amount} = req.body
const userId = req.user.id

const carbon = calculateCarbon("entertainment", amount)

const transaction = new Transaction({

userId,
type:"dth",
amount,
provider,
subscriberID,
carbonEmission:carbon

})

await transaction.save()

res.json({

message:"DTH recharge successful",
carbonEmission:carbon

})

}catch(err){

res.status(500).json({error:err.message})

}

}