import {Router} from 'express'
const router = Router()

import {getLoginPage} from "../controllers/loginController.js"

// get login page

router.get("/",getLoginPage) // / starts at localhost/login


// post login details

export default router