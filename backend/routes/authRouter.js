import {Router} from "express"
const router = Router()

import {getCurrentUser, getLoginPage, getSignupPage, login, logout, signup} from "../controllers/authController.js"
import passport from "../config/passport.js"
import { validateLogin, validateSignUp } from "../validators/authValidator.js"
import { validate } from "../middleware/validate.js"

// handle google oauth requests
router.get("/auth/google", 
    passport.authenticate("google", {
        scope: ["profile","email"]
    })
)

// handle authentication requests sent back from google
router.get("/auth/google/callback",
    passport.authenticate("google",{
        successRedirect: "/dashboard.html",
        failureRedirect: "/login"
    })
)

// user info router
router.get("/api/user",getCurrentUser)

// login router

// get login page
router.get("/login",getLoginPage)

// client sends login info
router.post("/login", validateLogin, validate, login)

// signin router

// get sign in page
router.get(["/sign_up","/signup"],getSignupPage)

// client sends sign up info
router.post(["/sign_up","/signup"], validateSignUp, validate, signup)

// logout router
router.post("/logout",logout)

export default router