import "dotenv/config"
import { prisma } from "./lib/prisma.js";
import  express from "express"
import path from "node:path"
import passport from "./config/passport.js";
import session from "express-session"



const app = express()

const isProduction = process.env.NODE_ENV === "production"

if (isProduction){
    app.set("trust proxy",1)
}

app.use(express.urlencoded({extended:true})) // able to parse req body
app.use(express.json()) // Allows backend to receive JSON quests ex: fetch()

app.use(session({
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        httpOnly: true,
        secure: isProduction,
        sameSite: "lax"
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

// Simple health check endpoint to allow hosting platform to check whether app is running
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    })
})

app.use(express.static (path.join(import.meta.dirname,'../frontend/public'))) // automatically serve public files


// Error Handling
app.use((e, req,res, next) => {

    console.error(e)
    res.status(500).send("Internal Server Error"
    )

})

export default app