import { element, jsonRequest, request } from "./api.js"

const dialog = document.getElementById("folder-dialog")
const form = document.getElementById("folder-name-form")
const input = document.getElementById("folder-name")
const saveButton = document.getElementById("save-folder-btn")
const newButton = document.getElementById("new-folder-btn")
const list = document.getElementById("folder-container")
const state = document.getElementById("folder-state")
const pageError = document.getElementById("page-error")
const dialogError = document.getElementById("dialog-error")
let editingId = null

function openEditor(folder) {
    editingId = folder?.id ?? null
    document.getElementById("dialog-title").textContent = folder ? "Rename folder" : "New folder"
    saveButton.textContent = folder ? "Save name" : "Create folder"
    input.value = folder?.name ?? ""
    dialogError.textContent = ""
    dialog.showModal()
    input.select()
}

function folderRow(folder) {
    const row = element("li", "flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5")
    const link = element("a", "flex min-w-0 flex-1 items-center gap-3 text-blue-700 underline-offset-4 hover:underline")
    link.href = `/folder.html?id=${folder.id}`
    const icon = element("span", "grid size-9 shrink-0 place-items-center rounded-sm bg-blue-100 text-blue-800 relative before:h-3 before:w-[18px] before:rounded-xs before:border-2 after:absolute after:top-[9px] after:left-[9px] after:h-[5px] after:w-2 after:rounded-t-xs after:border-2 after:border-b-0")
    icon.setAttribute("aria-hidden", "true")
    link.append(icon, element("span", "min-w-0 break-words", folder.name))

    const actions = element("div", "flex flex-wrap items-center gap-2")
    const rename = element("button", "inline-flex min-h-10 items-center justify-center rounded-sm px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-55", "Rename")
    rename.setAttribute("aria-label", `Rename ${folder.name}`)
    rename.addEventListener("click", () => openEditor(folder))
    const remove = element("button", "inline-flex min-h-10 items-center justify-center rounded-sm px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-55 text-red-700 hover:bg-red-50", "Delete")
    remove.setAttribute("aria-label", `Delete ${folder.name}`)
    remove.addEventListener("click", async () => {
        if (!window.confirm(`Delete “${folder.name}” and all its files?`)) return
        pageError.textContent = ""
        remove.disabled = true
        try {
            await request(`/api/folders/${folder.id}`, { method: "DELETE" }, "Could not delete the folder.")
            await loadFolders()
        } catch (error) {
            pageError.textContent = error.message
        } finally {
            remove.disabled = false
        }
    })
    actions.append(rename, remove)
    row.append(link, actions)
    return row
}

async function loadFolders() {
    const response = await request("/api/folders", undefined, "Could not load folders.")
    const folders = await response.json()
    list.replaceChildren(...folders.map(folderRow))
    state.hidden = folders.length > 0
    state.textContent = "No folders yet. Create one to start uploading."
}

newButton.addEventListener("click", () => openEditor())
document.getElementById("cancel-btn").addEventListener("click", () => dialog.close())
dialog.addEventListener("cancel", event => {
    if (saveButton.disabled) event.preventDefault()
})
form.addEventListener("submit", async event => {
    event.preventDefault()
    const name = input.value.trim()
    if (!name) {
        dialogError.textContent = "Enter a folder name."
        input.focus()
        return
    }

    const renaming = editingId !== null
    const url = renaming ? `/api/folders/${editingId}` : "/api/folders"
    saveButton.disabled = true
    document.getElementById("cancel-btn").disabled = true
    dialogError.textContent = ""
    pageError.textContent = ""
    try {
        await request(url, jsonRequest(renaming ? "PATCH" : "POST", { name }),
            renaming ? "Could not rename the folder." : "Could not create the folder.")
        dialog.close()
        await loadFolders()
    } catch (error) {
        const message = dialog.open ? dialogError : pageError
        message.textContent = error.message
    } finally {
        saveButton.disabled = false
        document.getElementById("cancel-btn").disabled = false
    }
})

async function initialize() {
    try {
        const response = await request("/api/user")
        const user = await response.json()
        document.getElementById("greeting").textContent = `Hello, ${user.name}!`
        newButton.disabled = false
        await loadFolders()
    } catch (error) {
        if (error.status === 401) {
            window.location.replace("/login")
            return
        }
        state.hidden = true
        pageError.textContent = error.message
    }
}

initialize()
