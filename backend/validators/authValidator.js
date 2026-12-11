import { body } from "express-validator"

// Exoport express-validator middleware
// name is the value passed from the req.body
// everything chained after is a validation check
// message behind each validation is the error message
export const validateFileAndFolderName = [
    body("name")
        .isString()
        .withMessage("Folder name must be a string")
        .bail()
        .trim()
        .isLength({min: 1, max: 255})
        .withMessage("Name must be between 1-255 characters")
]