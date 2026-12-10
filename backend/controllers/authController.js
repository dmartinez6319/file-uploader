/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
import bcrypt from "bcryptjs"
import passport from "../config/passport.js"
import {prisma} from "../lib/prisma.js"
import path from "node:path"

export const getLoginPage = (req,res) => {
    res.sendFile(
        path.join(import.meta.dirname,"../../frontend/public/login.html")
    )
}

export const getSignupPage = (req,res) => {
    res.sendFile(
        path.join(import.meta.dirname,"../../frontend/public/sign_up.html")
    )
}

export const signup = async (req,res, next) => {

    try {
        
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { name: req.body.username },
                    { email: req.body.email }
                ]
            }
        });

        if (existingUser) {
            return res.status(409).send("Username or email already taken");
        }

        const hashedPassword = await bcrypt.hash(req.body.password,10)
        const user = await prisma.user.create({
            data: {
                name: req.body.username,
                password: hashedPassword,
                email: req.body.email

            }
        })

        req.login(user, (e) => {
            if (e) {
                return next(e)
            }
            res.redirect("/")

        })

    } catch (e) {
        if (e.code === "P2002") {
            return res.status(409).send("Username or email already taken");
        }

        return next(e);
    }

}

export const login =  passport.authenticate("local",{
    successRedirect: "/dashboard.html",
    failureRedirect: "/login",
    failureMessage: true
})


export const getCurrentUser = (req,res) => {
    if (!req.isAuthenticated()){
        return res.status(401).json({message: "Not authenticated"})
    }
    res.json(req.user)
}

export const logout = (req, res, next) => {

    req.logout((e) => {
        if (e){
            return next(e)
        }
        res.redirect("/")
    })

}