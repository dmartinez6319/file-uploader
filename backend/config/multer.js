import multer from "multer"
import { randomUUID } from "node:crypto"
import path from "node:path"
import { mkdirSync } from "node:fs"


const uploadPath = path.join(import.meta.dirname, "../../uploads")
mkdirSync(uploadPath, { recursive: true })

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadPath)
    },

    filename: (req, file, cb) => {
        const uniqueName = randomUUID()
        const extension = path.extname(file.originalname)

        cb(null, uniqueName + extension)
    }

})

const upload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024
    }
})

export default upload