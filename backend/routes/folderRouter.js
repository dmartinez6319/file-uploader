import { Router } from "express";
import { createFolder, deleteFolder, getAllUserFolders, getFolder, renameFolder } from "../controllers/folderController.js";
import {requireAuth, requireFolderOwner} from "../middleware/auth.js"
import { uploadFile } from "../controllers/filesController.js";
import upload from "../config/multer.js"

const router = Router()

// GET

// get folder info
router.get("/:id",requireAuth, requireFolderOwner, getFolder)

// get all user folders
router.get("/", requireAuth, getAllUserFolders)

// POST

// create folder
router.post("/",requireAuth,createFolder)

// upload file into folder
router.post("/:id/files",requireAuth,requireFolderOwner,upload.single("file"),uploadFile)

// PATCH

// rename folder
router.patch("/:id",requireAuth,requireFolderOwner,renameFolder)

// DELETE

// delete folder
router.delete("/:id", requireAuth, requireFolderOwner, deleteFolder)

export default router