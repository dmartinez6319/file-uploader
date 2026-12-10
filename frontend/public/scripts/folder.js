const params = new URLSearchParams(window.location.search)
const folderId = params.get("id")
const fileContainer = document.getElementById("file-container")
const folderInfo = document.getElementById("folder-info")

const uploadBtn = document.getElementById("upload-file-btn")
const fileInput = document.getElementById("file-input")

let getFolderContent

const populateFileContainer = async (files) => {

    fileContainer.replaceChildren()

    files.forEach((item) => {
        const fileDiv = document.createElement("div")
        const nameTag = document.createElement("p")
        const mimeTypeTag = document.createElement("p")

        const deleteButton = document.createElement("button")
        const downloadLink = document.createElement("a")

        deleteButton.textContent = "Delete"
        downloadLink.textContent = "Download"

        downloadLink.href = `/api/files/${item.id}/download`

        deleteButton.addEventListener(("click") ,async () => {

            try {
                const response = await fetch(`/api/files/${item.id}`,{
                    method: "DELETE"
                })

                if (!response.ok){
                    console.log("Error deleting file")
                    return
                }

                await getFolderContent()


            } catch (e) {
                console.log(e)
            }

        })


        nameTag.textContent = item.name
        mimeTypeTag.textContent = item.mime_type

        fileDiv.appendChild(nameTag)
        fileDiv.appendChild(mimeTypeTag)
        fileDiv.appendChild(deleteButton)
        fileDiv.appendChild(downloadLink)
        fileContainer.appendChild(fileDiv)
    })

}

getFolderContent = async () => {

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

const uploadFile = async (formData) => {

    try {

        const response = await fetch(`/api/folders/${folderId}/files`,{
            method: "POST",
            body: formData
        })

        if (!response.ok){
            console.log("Error uploading file")
            return
        }

        getFolderContent()

    } catch (e) {
        console.log(e)
    }

}

uploadBtn.addEventListener("click", () => {
    fileInput.click()
})

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0]

    if (!file) return

    const formData = new FormData()
    formData.append("file",file)

    fileInput.value = ""
    uploadFile(formData)

    console.log(file)
})



getFolderContent()