/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

import passport from "../config/passport.js"
import { prisma } from "../lib/prisma.js"

export const requireAuth = (req,res,next) => {

    if (!req.isAuthenticated()) {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    next()

}

export const requireAdmin = (req,res,next) => {

}

export const requireFolderOwner = async (req,res,next) => {
    try {
        const folderId = Number(req.params.id) // Get requested folder from path parameter in url

        // Confirm that the folderID is a valid and a positive integer to match against database
        if (!Number.isInteger(folderId) || folderId <= 0) {
            return res.status(400).json({
                message: "Invalid folder ID"
            })
        }


        const folder = await prisma.folder.findUnique({
            where: {
                id: folderId
            },
            include: {
                files: true
            }
        })

        if (!folder) {
            return res.status(404).json({
                message: "Folder not found"
            })
        }

        if (folder.user_id !== req.user.id) {
            return res.status(403).json({
                message: "Forbidden"
            })
        }

        req.folder = folder
        next()

    } catch (e) {
        next(e)
    }
}

export const requireFileOwner = async (req,res,next) => {

    const fileId = Number(req.params.id)

            if (!Number.isInteger(fileId) || fileId <= 0) {
            return res.status(400).json({
                message: "Invalid file ID"
            })
        }

    try {

        const file = await prisma.file.findUnique({
            where: {
                id: fileId
            },
            include: {
                folder: true
            }
        })

        if (!file) {
            return res.status(404).json({message: "File not found"})
        }

        if (file.folder.user_id !== req.user.id){
            return res.status(403).json({message: "Forbidden"})
        }

        req.file = file

        next()

    } catch (e) {
        return next(e)
    }

}