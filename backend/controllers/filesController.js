/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

import {prisma} from "../lib/prisma.js"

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

    res.download(req.file.storage_path,req.file.name)

}

export const uploadFile = async (req,res,next) => {

    const fileName = req.body.name
    const mimeType = req.body.mime_type

    const file = await prisma.file.create({
        data: {
            folder_id: req.folder.id,
            mime_type: mimeType,
            name: fileName
        }
    })

    res.status(204).end()
}

export const deleteFile = async (req,res,next) => {

    const file = await prisma.file.delete({
        where: {
            id: req.file.id
        }
    })

    res.status(204).end()

}