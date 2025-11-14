
const loginForm = document.getElementById("startLoginForm")

console.log('khffj');

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const username = document.getElementById("loginUsername").value.trim()
  const password = document.getElementById("loginPassword").value.trim()

  const loginRequest = {
    username: username,
    password: password
  }

  
    const response = await fetch("http://localhost:8080/user/userLogin",{
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(loginRequest)
    })

  const jsonData = await response.json()

  const savedData = JSON.stringify(jsonData)

  localStorage.setItem("userData", savedData)

  window.location.href = "../user_account_home.html"
  
  //alert("Form submitted! Username: " + username + ", Password: " + password)
})

