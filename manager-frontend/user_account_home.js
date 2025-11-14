const userData = localStorage.getItem("userData")

const userJson = JSON.parse(userData)

console.log(userJson)

const usernameDisplay = document.getElementById("usernameDisplay")
usernameDisplay.textContent = `Welcome, ${userJson.username}!`

const vaultAccessHeader = document.getElementById("vaultAccessHeader")
if(userJson.vaults == null){
    vaultAccessHeader.textContent = `You don't have access to any vaults yet! Ask your admin to add you to a vault.`
} else {

    vaultAccessHeader.textContent = `Vaults you have access to:`

    const vaultDisplayTable = document.getElementById("vaultDisplayTable")

    let html = `
    <th>Title</th>
    <th>No. of entries</th>`

    const vaults = userJson.vaults
    vaults.map((e) => {
        let title = e.title
        let numOfEntries = e.vaultEntryDtos.length
        let vaultId = e.id
        html += `
        <tr>
            <td><a id="vault${vaultId}" href="./vault_entry_page.html?vaultId=${vaultId}">${title}</a></td>
            <td>${numOfEntries}</td>
        </tr>`
    })
    vaultDisplayTable.innerHTML = html

}

