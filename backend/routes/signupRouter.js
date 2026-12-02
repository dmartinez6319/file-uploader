import { Router } from "express";
const router = Router()

import {getSignupPage} from "../controllers/signupController.js"

// get page
router.get("/",getSignupPage)

// client requests to create account

export default router