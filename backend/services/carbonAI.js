exports.predictCarbon = (type, amount) => {

let factor = 0
let tip = ""

if(type === "recharge"){
factor = 0.0009
tip = "Use WiFi calling to reduce telecom energy usage"
}

if(type === "electricity"){
factor = 0.002
tip = "Switch to LED lights and energy efficient appliances"
}

if(type === "broadband"){
factor = 0.001
tip = "Turn off router at night to save electricity"
}

const predictedCarbon = amount * factor

return {
predictedCarbon,
tip
}

}