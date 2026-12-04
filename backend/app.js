import "dotenv/config"
import { prisma } from "./lib/prisma.js";
import  express from "express"
import path from "node:path"
import passport from "passport";

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.urlencoded({extended:true})) // able to parse req body
app.use(express.json()) // Allows backend to receive JSON quests ex: fetch()

// Routers
import authRouter from "./routes/authRouter.js"


app.use("/",authRouter)
app.use(express.static (path.join(import.meta.dirname,'../frontend/public'))) // automatically serve public files


// Error Handling
app.use((e, req,res, next) => {

    console.error(e)
    res.status(500).send("Internal Server Error"
    )

})

app.listen(PORT, (e) => {

    if (e) {throw e}
    console.log(`Listening on http://localhost:${PORT}`)

})