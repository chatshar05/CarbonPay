const API_URL = "http://localhost:5004/api"

export const apiRequest = async (endpoint, method="GET", body=null) => {

  const token = localStorage.getItem("token")

  const res = await fetch(`${API_URL}${endpoint}`,{
    method,
    headers:{
      "Content-Type":"application/json",
      Authorization: token
    },
    body: body ? JSON.stringify(body) : null
  })

  const data = await res.json()

  if(!res.ok){
    throw new Error(data.message || "API Error")
  }

  return data
}