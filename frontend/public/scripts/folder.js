import { element, request } from "./api.js"

const folderId = new URLSearchParams(window.location.search).get("id")
const folderUrl = `/api/folders/${encodeURIComponent(folderId)}`
const list = document.getElementById("file-container")
const state = document.getElementById("file-state")
const count = document.getElementById("file-count")
const pageError = document.getElementById("page-error")
const uploadButton = document.getElementById("upload-file-btn")
const fileInput = document.getElementById("file-input")

function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / 1024 ** 2).toFixed(1)} MB`
}

function fileRow(file) {
    const row = element("li", "flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5")
    const icon = element("span", "grid size-9 shrink-0 place-items-center rounded-sm bg-blue-100 text-blue-800 before:h-[17px] before:w-[13px] before:rounded-xs before:border-2")
    icon.setAttribute("aria-hidden", "true")
    const summary = element("div", "flex min-w-0 flex-1 items-center gap-3")
    const details = element("div", "min-w-0 break-words")
    details.append(element("p", "font-medium", file.name), element("p", "text-sm text-slate-600", formatSize(file.size)))
    summary.append(icon, details)

    const actions = element("div", "flex flex-wrap items-center gap-2")
    const download = element("a", "inline-flex min-h-10 items-center justify-center rounded-sm px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-55 border border-slate-400", "Download")
    download.href = `/api/files/${file.id}/download`
    download.setAttribute("aria-label", `Download ${file.name}`)
    const remove = element("button", "inline-flex min-h-10 items-center justify-center rounded-sm px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-55 text-red-700 hover:bg-red-50", "Delete")
    remove.setAttribute("aria-label", `Delete ${file.name}`)
    remove.addEventListener("click", async () => {
        if (!window.confirm(`Delete “${file.name}”?`)) return
        pageError.textContent = ""
        remove.disabled = true
        try {
            await request(`/api/files/${file.id}`, { method: "DELETE" }, "Could not delete the file.")
            await loadFiles()
        } catch (error) {
            pageError.textContent = error.message
        } finally {
            remove.disabled = false
        }
    })
    actions.append(download, remove)
    row.append(summary, actions)
    return row
}

async function loadFiles() {
    const response = await request(folderUrl, undefined, "Could not open this folder.")
    const folder = await response.json()
    document.getElementById("folder-info").textContent = folder.name
    document.title = `${folder.name} · File Uploader`
    count.textContent = `${folder.files.length} ${folder.files.length === 1 ? "file" : "files"}`
    list.replaceChildren(...folder.files.map(fileRow))
    state.hidden = folder.files.length > 0
    state.textContent = "No files yet. Upload a file to get started."
}

uploadButton.addEventListener("click", () => fileInput.click())
fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0]
    fileInput.value = ""
    if (!file) return

    const body = new FormData()
    body.append("file", file)
    pageError.textContent = ""
    uploadButton.disabled = true
    uploadButton.textContent = "Uploading…"
    try {
        await request(`${folderUrl}/files`, { method: "POST", body }, "Could not upload the file.")
        await loadFiles()
    } catch (error) {
        pageError.textContent = error.message
    } finally {
        uploadButton.disabled = false
        uploadButton.textContent = "+ Upload file"
    }
})

async function initialize() {
    try {
        if (!folderId || !/^[1-9][0-9]*$/.test(folderId)) throw new Error("Choose a folder from My folders.")
        await loadFiles()
        uploadButton.disabled = false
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
