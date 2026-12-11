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
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    },
    name: "USER-SEC",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: new PrismaSessionStore(
        prisma,
        {
            checkPeriod: 2 * 60 * 1000,
            dbRecordIdIsSessionId: true,
            dbRecordIdFunction: undefined
        }
    )
}))


app.use(passport.initialize());
app.use(passport.session());

// Routers
import authRouter from "./routes/authRouter.js"
import folderRouter from "./routes/folderRouter.js"
import filesRouter from "./routes/filesRouter.js"
import { PrismaSessionStore } from "@quixo3/prisma-session-store";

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