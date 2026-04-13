const {predictCarbon} = require("../services/carbonAI")

exports.predict = (req,res)=>{

try{

const {type, amount} = req.body

const result = predictCarbon(type, amount)

res.json(result)

}catch(err){

res.status(500).json({error:err.message})

}

}