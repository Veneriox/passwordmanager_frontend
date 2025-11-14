/*console.log("SCRIPT STARTED")
const urlParams = new URLSearchParams(window.location.search)
const vaultId = urlParams.get('vaultId')


const response = await fetch(`http://localhost:8080/vault/${vaultId}`, {
    method: "GET",
})

const entryDisplayTable = document.getElementById("entryDisplayTable")
const vaultEntryHeader = document.getElementById("vaultEntryHeader")

const jsonData = await response.json()


if(jsonData.vaultEntryModels == null){
    vaultEntryHeader.textContent = `There are no entries in this vault.`
} else {
    let html = `
    <tr>
        <th>Title</th>
        <th>Username/Email</th>
        <th>Password</th>
        <th>URL</th>
        <th>Notes</th>
        <th>Actions</th>
    </tr>
    `
    let searchInput = document.getElementById("entrySearchInput")

    const render = (renderEntries) => {
        console.log("ELEMENTS RENDERED")
        renderEntries.map((e) => {
            let title = e.title
            let username = e.username
            let password = e.password
            let url = e.url
            let notes = e.notes
            let id = e.id
            html += `
            <tr>
                <td>${title}</td>
                <td>${username}</td>
                <td>${password}</td>
                <td>${url}</td>
                <td>${notes}</td>
                <td><button>Edit</button><button>Delete</button></td>
            </tr>`
        })
        html += `
        <tr>
            <form id="addEntryForm">
                <td><input id="addEntryTitle" placeholder="Title" required></input></td>
                <td><input id="addEntryUsername" placeholder="Username" required></input></td>
                <td><input id="addEntryPassword" placeholder="Password" required></input></td>
                <td><input id="addEntryUrl" placeholder="URL" required></input></td>
                <td><input id="addEntryNotes" placeholder="Notes" required></input></td>
                <td><button type="submit">Add Entry</button></td>
            </form>
        </tr>`
        entryDisplayTable.innerHTML = html
    }

    let entries = jsonData.vaultEntryModels
    render(entries)

    const addEntryForm = document.getElementById("addEntryForm")
    addEntryForm.addEventListener("submit", async (e) => {
        console.log("POST FUNC CALLED")
        e.preventDefault()

        const newTitle = document.getElementById("addEntryTitle").value.trim()
        const newUsername = document.getElementById("addEntryUsername").value.trim()
        const newPassword = document.getElementById("addEntryPassword").value.trim()
        const newUrl = document.getElementById("addEntryUrl").value.trim()
        const newNotes = document.getElementById("addEntryNotes").value.trim()

        const vaultEntryDto = {
            title: newTitle,
            username: newUsername,
            password: newPassword,
            url: newUrl,
            notes: newNotes
        }

        const response = await fetch(`http://localhost:8080/vault/${vaultId}/vaultEntry/`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(vaultEntryDto)
        })

        const jsonData = await response.json()

        const savedData = JSON.stringify(jsonData)

        entries.push(savedData)
        render(entries)
    })

    //WORK IN PROGRESS
    searchInput.addEventListener("keyup", () => {
        let searchTerm = searchInput.value.trim().toLowerCase()
        if(searchTerm != ""){
        let filteredEntries = entries.filter(entry => (entry.title.toLowerCase().includes(searchTerm)))
        render(filteredEntries)
        }
    })
}*/

document.addEventListener("DOMContentLoaded", async () => {

  const urlParams = new URLSearchParams(window.location.search);

  const vaultId = urlParams.get("vaultId");


  
  const response = await fetch(`http://localhost:8080/vault/${vaultId}`, {

    method: "GET",

  });



  const entryDisplayTable = document.getElementById("entryDisplayTable");

  const vaultEntryHeader = document.getElementById("vaultEntryHeader");

  const searchInput = document.getElementById("entrySearchInput");



  const jsonData = await response.json();



  if (

    jsonData.vaultEntryModels == null ||

    jsonData.vaultEntryModels.length === 0

  ) {

    vaultEntryHeader.textContent = `There are no entries in this vault.`;

    return;

  }



  let entries = jsonData.vaultEntryModels;


  const render = (renderEntries) => {

    let html = `

      <tr>

        <th>Title</th>

        <th>Username/Email</th>

        <th>Password</th>

        <th>URL</th>

        <th>Notes</th>

        <th>Actions</th>

      </tr>

    `;



    renderEntries.forEach((e) => {

      html += `

        <tr>

          <td>${e.title}</td>

          <td>${e.username}</td>

          <td>${e.password}</td>

          <td>${e.url}</td>

          <td>${e.notes}</td>

          <td><button onclick="handleEdit(${e.id})">Edit</button><button onclick="handleDelete(${e.id})"">Delete</button></td>

        </tr>

      `;

    });


    html += `

      <tr>

          <td><input id="addEntryTitle" placeholder="Title" required></td>

          <td><input id="addEntryUsername" placeholder="Username" required></td>

          <td><input id="addEntryPassword" placeholder="Password" required><label>Auto-generate</label><input type="checkbox" id="doAutoGenPass"></td>

          <td><input id="addEntryUrl" placeholder="URL" required></td>

          <td><input id="addEntryNotes" placeholder="Notes" required</input></td>

          <td><button type="submit">Add Entry</button></td>

      </tr>

    `;



    entryDisplayTable.innerHTML = html;



    setupAddEntryForm();

  };

  const handleEdit = (id) => {

  }

  const handleDelete = async (id) => {
      const delResponse = await fetch(`http://localhost:8080/vault/${id}`, {
      method: "DELETE",
      })

      const newResponse = await fetch(`http://localhost:8080/vault/${vaultId}`, {
        method: "GET",
      });

      entries = newResponse.vaultEntryModels

      render(entries)
  }


  const setupAddEntryForm = () => {

    const addEntryForm = document.getElementById("addEntryForm");

    if (!addEntryForm) return;



    addEntryForm.addEventListener("submit", async (e) => {

      e.preventDefault();



      const newTitle = document.getElementById("addEntryTitle").value.trim();

      const newUsername = document.getElementById("addEntryUsername").value.trim();

      const newPassword = document.getElementById("addEntryPassword").value.trim();

      const newUrl = document.getElementById("addEntryUrl").value.trim();

      const newNotes = document.getElementById("addEntryNotes").value.trim();

      const checkBox = document.getElementById("doAutoGenPass").checked
      
      let doAutoGen = false

      //MAKE SELECTABLE
      const useSymbols = "NUMBERS,UPPER_CASE"
      const passLength = 8
      
      if(checkBox){
        doAutoGen = true
      }
    



      const vaultEntryDto = {

        title: newTitle,

        username: newUsername,

        password: newPassword,

        url: newUrl,

        notes: newNotes,

      };



      console.log(vaultEntryDto);

      console.log(vaultId);



      const response = await fetch(

        `http://localhost:8080/vault/${vaultId}/vaultEntry/?autoGenPass=${doAutoGen}&symbols=${useSymbols}&length=${passLength}`,

        {

          method: "POST",

          headers: { "Content-Type": "application/json" },

          body: JSON.stringify(vaultEntryDto),

        }

      );



      const savedEntry = await response.json()

      entries.push(savedEntry[savedEntry.length-1])
      
      addEntryForm.reset();

      render(entries); 

    });

  };





  searchInput.addEventListener("keyup", () => {

    const searchTerm = searchInput.value.trim().toLowerCase();

    if (searchTerm === "") {

      render(entries);

      return;

    }



    const filteredEntries = entries.filter((entry) =>

      entry.title.toLowerCase().includes(searchTerm)

    );

    render(filteredEntries);

  });



  // Initiales Rendern

  render(entries);

});




