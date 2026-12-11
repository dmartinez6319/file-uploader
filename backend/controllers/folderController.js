/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

import {prisma} from "../lib/prisma.js"
import { deleteFileHelper } from "./filesController.js"

// GET Method
export const getFolder = async (req,res,next) => {

    try {


        const folder = await prisma.folder.findUnique({
            where: {
                id: req.folder.id
            },
            include: {
                files: true
            }
        })

        return res.status(200).json(folder)

    } catch (e) {
        return next(e)
    }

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
export const deleteFolder = async (req,res,next) => {

    try {

        if (req.folder.files?.[0]){

            for (let i = 0; i < req.folder.files.length;i++){

               await deleteFileHelper(req.folder.files[i])

            }

        }

        const folder = await prisma.folder.delete({
            where: {
                id: req.folder.id // use the folder that is verified in the requireFolderOwner instead of trusting a folder id from the client
            }
        })

        return res.status(204).end()

    } catch (e) {
        return next(e)
    }

}

// PATCH method
export const renameFolder = async (req,res,next) => {

    try {

        const newName = req.body.name

        const folder = await prisma.folder.update({
            where: {
                id: req.folder.id
            },
            data: {
                name: newName
            }
        })

        res.status(200).json(folder)

    } catch (e) {
        return next(e)
    }

}