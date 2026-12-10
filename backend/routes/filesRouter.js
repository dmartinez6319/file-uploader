import { Router } from "express";
import { requireAuth, requireFileOwner, requireFolderOwner } from "../middleware/auth.js";
import { deleteFile, downloadFile, getFile } from "../controllers/filesController.js";
const router = Router()

router.use(requireAuth)
router.use("/:id",requireFileOwner)

// Get

router.get("/:id", getFile) // Get specific file metadata
// a folder's files are included as an array inside the folder get request

router.get("/:id/download", downloadFile) // Download file request

// Post
// Uploading files into folder is in folderRouter

// Delete
router.delete("/:id", deleteFile) // Delete file request

export default router