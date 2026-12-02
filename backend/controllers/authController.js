/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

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

export const login = (req,res) => {

}

export const logout = (req, res) => {

}