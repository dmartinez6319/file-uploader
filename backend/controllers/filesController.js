/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

import {prisma} from "../lib/prisma.js"
import { unlink } from "node:fs/promises"


export const getFile = (req,res,next) => {

    return res.status(200).json({
        id: req.file.id,
        name: req.file.name,
        mime_type: req.file.mime_type,
        size: req.file.size,
        created_at: req.file.created_at
    })

}

export const downloadFile = (req,res,next) => {

    console.log(req.file)
    console.log(req.file.storage_path)
    res.download(req.file.storage_path,req.file.name)

}

export const uploadFile = async (req,res,next) => {

    if (!req.file) {
        return res.status(400).json({message: "No file uploaded"})
    }

    console.log(req.file)

    let file

    try {

        file = await prisma.file.create({
        data: {
            folder_id: req.folder.id,
            mime_type: req.file.mimetype,
            name: req.file.originalname,
            storage_path: req.file.path,
            size: req.file.size

        }
        })

    } catch (e) {

        try {
            await unlink(req.file.path)
        } catch (cleanupError) {
            console.error("Failed to remove uploaded file", cleanupError)
        }

        return next(e)

    }

            res.status(201).json({
            id: file.id,
            name: file.name,
            mime_type: file.mime_type,
            size: file.size,
            created_at: file.created_at
        })

}

export const deleteFileHelper = async (file) => {

    try {
        await unlink(file.storage_path)
    } catch (e) {
        if (e.code !== "ENOENT") {
            throw e
        }
    }

    const deletedFile = await prisma.file.delete({
        where: {
            id: file.id
        }
    })

}

export const deleteFile = async (req,res,next) => {


    await deleteFileHelper(req.file)

    res.status(204).end()

}