exports.calculateCarbon = (type, amount) => {

let factor = 0

if(type === "electricity") factor = 0.002
if(type === "broadband") factor = 0.001
if(type === "gas") factor = 0.0016

return parseFloat((amount * factor).toFixed(4))

}