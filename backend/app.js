import "dotenv/config"
import { prisma } from "./lib/prisma.js";
import  express from "express"
import path from "node:path"

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.static (path.join(import.meta.dirname,'../frontend/public'))) // automatically serve public files
app.use(express.urlencoded({extended:true})) // able to parse req body
app.use(express.json()) // Allows backend to receive JSON quests ex: fetch()

// Routers
import signinRouter from "./routes/signupRouter.js"
import loginRouter from "./routes/loginRouter.js"

app.use(["/sign_in","/signin"],signinRouter)
app.use("/login",loginRouter)

// Error Handling
app.use((e, req,res, next) => {

    console.error(e)
    res.status(500).send(
        `Server Error: ${e.message}`
    )

})

app.listen(PORT, (e) => {

    if (e) {throw e}
    console.log(`Listening on http://localhost:${PORT}`)

})