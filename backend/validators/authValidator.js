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

export const validateSignUp = [
    body("username")
        .isString()
        .withMessage("Username must be a string")
        .bail()
        .trim()
        .isAlphanumeric()
        .withMessage("Username must be alphanumeric")
        .bail()
        .isLength({min: 1, max: 255}),
    body("password")
        .hide()
        .isString()
        .bail()
        .withMessage("Password must be a string")
        .isLength({min: 3})
        .withMessage("Password must be atleast 3 characters long")
        .bail(),
    body("confirmPassword")
        .hide()
        .custom((value, {req}) => {
            return value === req.body.password
        })
        .withMessage("Passwords must match"),
    body("email")
        .isString()
        .withMessage("Email must be a string")
        .bail()
        .isEmail()
        .withMessage("Must be a valid email")
]

export const validateLogin = [
    body("username")
        .isString()
        .withMessage("Username must be a string")
        .bail()
        .notEmpty({ ignore_whitespace: true })
        .withMessage("Username is required"),
    body("password")
        .hide()
        .isString()
        .withMessage("Password must be a string")
        .bail()
        .notEmpty()
        .withMessage("Password is required")
]
