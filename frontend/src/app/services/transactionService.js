export async function saveTransaction(type, amount, provider) {

  const token = localStorage.getItem("token")

  try {

    await fetch("http://localhost:5004/api/transactions",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        Authorization:token
      },
      body:JSON.stringify({
        type,
        amount,
        provider
      })
    })

  } catch (err) {

    console.log("MongoDB save failed",err)

  }

}