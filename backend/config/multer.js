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
        cb(null, randomUUID())
    }

})

const invalidFilename = new Error("Filename must be 1 to 255 characters, contain no control characters, and cannot be . or ..")

const maxFileSizeMiB = 10

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const name = file.originalname
        const trimmedName = name.trim()
        if (!trimmedName || [...name].length > 255 || /\p{Cc}/u.test(name) ||
            trimmedName === "." || trimmedName === "..") {
            return cb(invalidFilename)
        }

        cb(null, true)
    },
    limits: {
        fileSize: maxFileSizeMiB * 1024 * 1024
    }
})

const receiveFile = upload.single("file")

export default function uploadSingleFile(req, res, next) {
    receiveFile(req, res, (error) => {
        if (error === invalidFilename) {
            return res.status(400).json({
                errors: [{ path: "file", msg: error.message }]
            })
        }

        if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
            return res.status(413).json({
                errors: [{ path: "file", msg: `File is too large. The limit is ${maxFileSizeMiB} MiB.` }]
            })
        }

        next(error)
    })
}
