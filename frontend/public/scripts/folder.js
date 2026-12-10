const params = new URLSearchParams(window.location.search)
const folderId = params.get("id")
const fileContainer = document.getElementById("file-container")
const folderInfo = document.getElementById("folder-info")

const populateFileContainer = (files) => {

    fileContainer.replaceChildren()

    files.forEach((item) => {
        const fileDiv = document.createElement("div")
        const nameTag = document.createElement("p")
        const mimeTypeTag = document.createElement("p")

        nameTag.textContent = item.name
        mimeTypeTag.textContent = item.mime_type

        fileDiv.appendChild(nameTag)
        fileDiv.appendChild(mimeTypeTag)
        fileContainer.appendChild(fileDiv)
    })

}

const getFolderContent = async () => {

    try {

        const response = await fetch(`/api/folders/${folderId}`)

        if (!response.ok){
            console.log("Error getting folder")
            return
        }

        const folderData = await response.json()

        const files = folderData.files

        folderInfo.textContent = folderData.name
        populateFileContainer(files)

    } catch (e) {
        console.error(e)
    }

}

getFolderContent()