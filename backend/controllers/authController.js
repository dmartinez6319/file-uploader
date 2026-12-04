/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

import passport from "../config/passport.js"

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

export const signup = (req,res) => {

}

export const login =  passport.authenticate("local",{
    successRedirect: "/",
    failureRedirect: "/",
    failureMessage: true
})


export const logout = (req, res) => {

}