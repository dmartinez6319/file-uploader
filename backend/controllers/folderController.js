/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

import {prisma} from "../lib/prisma.js"

// GET Method
export const getFolder = (req,res) => {

}

// GET method
export const getAllUserFolders = async (req,res,next) => {

    try {

        const folders = await prisma.folder.findMany({
            where: {user_id: req.user.id}
        })

        return res.status(200).json(folders)

    } catch (e) {
        return next(e)
    }

}

// POST method
export const createFolder = async (req,res,next) => {

    try {

        const folderName = req.body.name
        const folder = await prisma.folder.create({
            data: {
                name: folderName,
                user_id: req.user.id
            }
        })


        return res.status(201).json(folder)

    } catch (e) {
        return next(e)
    }

}

// DELETE method
export const deleteFolder = (req,res) => {

}

// PATCH method
export const renameFolder = (req,res) => {

}