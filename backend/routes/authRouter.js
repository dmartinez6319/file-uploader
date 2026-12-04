import {Router} from "express"
const router = Router()

import {getCurrentUser, getLoginPage, getSignupPage, login, logout, signup} from "../controllers/authController.js"

// user info router
router.get("/api/user",getCurrentUser)

// login router

// get login page
router.get("/login",getLoginPage)

// client sends login info
router.post("/login",login)

// signin router

// get sign in page
router.get(["/sign_up","/signup"],getSignupPage)

// client sends sign up info
router.post(["/sign_up","/signup"],signup)

// logout router
router.post("/logout",logout)

export default router