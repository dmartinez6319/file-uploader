/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */

import { randomUUID } from "node:crypto"
import {prisma} from "../lib/prisma.js"
import { unlink } from "node:fs/promises"
import { supabase } from "../lib/supabase.js"
import e from "express"


export const getFile = (req,res,next) => {

    return res.status(200).json({
        id: req.file.id,
        name: req.file.name,
        mime_type: req.file.mime_type,
        size: req.file.size,
        created_at: req.file.created_at
    })

}

export const downloadFile = async (req,res,next) => {

    const {data, error} = await supabase
        .storage
        .from("user-files")
        .createSignedUrl(req.file.storage_path,60,{
            download: req.file.name
        })

    if (error){
        return next(error)
    }

    res.redirect(data.signedUrl)

}

export const uploadFile = async (req,res,next) => {

    if (!req.file) {
        return res.status(400).json({message: "No file uploaded"})
    }


    const storagePath = `${req.user.id}/${randomUUID()}`

    // upload the actual file to supabase
    const {error} = await supabase.storage
        .from("user-files")
        .upload(storagePath,req.file.buffer, {
            contentType: req.file.mimetype,
            upsert: false
        })

        if (error){
            return next(error)
        }

    let file

    try {

        file = await prisma.file.create({
        data: {
            folder_id: req.folder.id,
            mime_type: req.file.mimetype,
            name: req.file.originalname,
            storage_path: storagePath,
            size: req.file.size

        }
        })

    } catch (e) {

        // Remove the uploaded file if prisma fails
        try {
            const { error } = await supabase.storage
            .from("user-files")
            .remove([storagePath])

            if (error) {
                throw error
            }
            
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



    const {error} = await supabase.storage
        .from("user-files")
        .remove([file.storage_path])
        
    if (error) {
        throw error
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