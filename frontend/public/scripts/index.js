async function showSignedInNavigation() {
    const response = await fetch("/api/user").catch(() => null)
    if (!response?.ok) return

    const user = await response.json()
    document.getElementById("greeting").textContent = `Hello, ${user.name}!`
    document.getElementById("login").hidden = true
    document.getElementById("sign-up").hidden = true
    document.getElementById("dashboard-link").hidden = false
    document.getElementById("landing-logout").hidden = false
    const action = document.getElementById("get-started")
    action.textContent = "Open my folders"
    action.href = "/dashboard.html"
}

showSignedInNavigation()
