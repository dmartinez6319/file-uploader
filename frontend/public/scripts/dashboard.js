const dialog = document.getElementById("folder-dialog")
const newFolderBtn = document.getElementById("new-folder-btn")
const cancelBtn = document.getElementById("cancel-btn")
const form = document.getElementById("create-folder-form")

const folderContainer = document.getElementById("folder-container")
// Get Folders array from /api/folders and display in folder-container
const loadFolders = async () => {

    try {
        const response = await fetch("/api/folders")

        const foldersJSON = await response.json()

        if (!response.ok) {
            console.log("Error getting Folders")
            return
        }

        console.log(foldersJSON)   
        
        folderContainer.replaceChildren()

        foldersJSON.forEach(element => {
            const folderSection = document.createElement("div")
            const folderTitle = document.createElement("h3")
            const folderContent = document.createElement("a")

            folderTitle.textContent = element.name
            folderContent.textContent = "Select"
            folderContent.href = `/folder.html?id=${element.id}`

            folderSection.appendChild(folderTitle)
            folderSection.appendChild(folderContent)
            folderContainer.appendChild(folderSection)

        });
        
    } catch (e) {
        console.log(e)
    }


}

newFolderBtn.addEventListener("click", () => {
    dialog.showModal()
})

cancelBtn.addEventListener("click", () => {
    dialog.close()
})

form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const name = document.getElementById("folder-name").value.trim()

    try {

        const response = await fetch("/api/folders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({name})
        })



        const folderJSON = await response.json()
        
        if (!response.ok){
            console.error("Error creating folder")
            return
        }

        console.log(folderJSON)

        form.reset()
        dialog.close()

        loadFolders()
        // window.location.reload()

    } catch (e) {
        console.log(e)
    }


})

const getCurrentUser = async () => {

    try {

        const response = await fetch("/api/user")

        if (response.ok){
            const user = await response.json()

            document.getElementById("greeting").textContent = `Hello, ${user.name}!`

            const logoutLink = document.createElement("a")

            logoutLink.textContent = "Logout"
            logoutLink.href = "#"

            logoutLink.addEventListener("click", async (e) => {
                e.preventDefault()

                const response = await fetch("/logout", {
                    method: "POST"
                })

                if (response.ok) {
                    window.location.href = "/"
                }
            })
            document.getElementById("navbar").appendChild(logoutLink)
            loadFolders()

        } else {
            window.location.href = "/"
        }

    } catch (e) {
        console.log(e)
    }

}

getCurrentUser()
