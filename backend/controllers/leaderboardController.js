const Transaction = require("../models/Transaction")
const User = require("../models/User")

exports.getLeaderboard = async (req,res)=>{

try{

// group carbon emissions by user
const leaderboard = await Transaction.aggregate([
{
$group:{
_id:"$userId",
totalCarbon:{ $sum:"$carbonEmission" }
}
},
{
$sort:{ totalCarbon:1 }
}
])

// attach user names
const result = []

for(let entry of leaderboard){

const user = await User.findById(entry._id)

result.push({
user:user.name,
carbon:entry.totalCarbon
})

}

res.json(result)

}catch(err){

res.status(500).json({error:err.message})

}

}