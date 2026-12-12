import { request } from "./api.js"

const form = document.getElementById("auth-form")
const feedback = document.getElementById("auth-error")
const submit = form.querySelector('button[type="submit"]')

form.addEventListener("submit", async event => {
    event.preventDefault()
    const body = new URLSearchParams(new FormData(form))
    const signup = new URL(form.action).pathname === "/sign_up"
    feedback.textContent = ""
    if (signup && body.get("password") !== body.get("confirmPassword")) {
        feedback.textContent = "Passwords must match."
        document.getElementById("confirmPassword").focus()
        return
    }

    submit.disabled = true
    try {
        const response = await request(form.action, { method: "POST", body },
            signup ? "Could not sign up. Check your details and try again." : "Could not log in. Try again.")
        const destination = new URL(response.url).pathname
        if (destination === "/dashboard.html" || (signup && destination === "/")) {
            window.location.assign("/dashboard.html")
        } else {
            feedback.textContent = "Incorrect username or password."
        }
    } catch (error) {
        feedback.textContent = error.status === 409 ? "Username or email already taken." : error.message
    } finally {
        submit.disabled = false
    }
})
