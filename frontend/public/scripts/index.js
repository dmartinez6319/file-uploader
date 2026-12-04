
const showAuthenticatedNavbar = () => {
    const logInLink = document.querySelector("#login")?.remove()
    const signUpLink = document.querySelector("#sign-up")?.remove()

}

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
            showAuthenticatedNavbar()
        }

    } catch (e) {
        console.log(e)
    }

}

getCurrentUser()