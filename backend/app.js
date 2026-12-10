import "dotenv/config"
import { prisma } from "./lib/prisma.js";
import  express from "express"
import path from "node:path"
import passport from "./config/passport.js";
import session from "express-session"

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.urlencoded({extended:true})) // able to parse req body
app.use(express.json()) // Allows backend to receive JSON quests ex: fetch()

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}))


app.use(passport.initialize());
app.use(passport.session());

// Routers
import authRouter from "./routes/authRouter.js"
import folderRouter from "./routes/folderRouter.js"
import filesRouter from "./routes/filesRouter.js"

app.use("/",authRouter)
app.use("/api/folders",folderRouter)
app.use("/api/files",filesRouter)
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