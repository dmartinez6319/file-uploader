/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

import path from "node:path"

export const getSignupPage = (req,res) => {
    res.sendFile(
        path.join(import.meta.dirname,"../../frontend/public/sign_in.html")
    )
}