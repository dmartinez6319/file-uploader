export async function request(url, options, fallback = "Something went wrong. Try again.") {
    const response = await fetch(url, options)
    if (response.ok) return response

    const details = await response.json().catch(() => null)
    const error = new Error(details?.errors?.[0]?.msg || details?.message || fallback)
    error.status = response.status
    throw error
}

export function jsonRequest(method, body) {
    return { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
}

export function element(tag, className, text) {
    const node = document.createElement(tag)
    node.className = className
    if (text !== undefined) node.textContent = text
    return node
}
