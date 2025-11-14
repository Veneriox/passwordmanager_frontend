const accountForm = document.getElementById("accountCreationForm")

accountForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const username = document.getElementById("regUsername").value.trim()
  const mail = document.getElementById("regMail").value.trim()
  const password = document.getElementById("regPassword").value.trim()
  const passwordConfirm = document.getElementById("regPasswordConfirm").value.trim()

  if(password != passwordConfirm){
    alert("Passwords don't match! Please try again.")
  } else {
    
    const userDto = {
      username: username,
      mail: mail,
      password: password
    }

    const response = await fetch("http://localhost:8080/user/",{
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(userDto)
    })

    const jsonData = await response.json()

    const savedData = JSON.stringify(jsonData)

    localStorage.setItem("userData", savedData)

    window.location.href = "../user_account_home.html"
  }
  
})