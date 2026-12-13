import {describe, test, it, expect, vi} from "vitest"
import { getLoginPage, getSignupPage, signup, login, logout } from "../../backend/controllers/authController.js"
import path from "node:path"
import { body } from "express-validator"
import { prisma } from "../../backend/lib/prisma.js"

// intercept any prisma function used in any act functions below
vi.mock("../../backend/lib/prisma.js", () => ({
    prisma: {
        user: {
            findFirst: vi.fn()
        }
    }
}))

vi.mock("../../backend/config/passport.js", () => ({
    default: {
        authenticate: vi.fn(() => vi.fn()),
    },
}))

describe("auth validation", () => {
    
    describe("getLoginPage", () => {

        it("sends the login HTML file", () => {

        // Arange
        const req = {

        }

        const res = {
            sendFile: vi.fn()

        }

        // Act
        getLoginPage(req,res)

        // Assert

        expect(res.sendFile).toHaveBeenCalledWith(path.join(import.meta.dirname,"../../frontend/public/login.html"))

    })

    })

    describe("getSignupPage", () => {

        it("sends the signup HTML file", () => {

            const req = {}
            const res = {
                sendFile: vi.fn()
            }

                    getSignupPage(req,res)

        expect(res.sendFile).toHaveBeenCalledWith(path.join(import.meta.dirname,"../../frontend/public/sign_up.html"))

        })




    })

    describe("signup", () => {

        it("sends a status code of 409 when an email is already taken", async () => {

            const req = {

                body: {
                    id: 1,
                    username: "dan",
                    email: "dan@gmail.com"
                }

            }
            const res = {
                status: vi.fn().mockReturnThis(),
                send: vi.fn()
            }

            const next = vi.fn()

            // Configure what the prisma function in the actual controller returns
            prisma.user.findFirst.mockResolvedValue({
                id: 1,
                name: "dan",
                email: "dan@gmail.com"
            })

            await signup(req,res,next)

            expect(res.status).toHaveBeenCalledWith(409)
            expect(res.send).toHaveBeenCalledWith("Username or email already taken")

            expect(next).not.toHaveBeenCalled()

            expect(prisma.user.findFirst).toHaveBeenCalledWith({
                where: {
                    OR: [
                        {name: req.body.username},
                        {email: req.body.email}
                    ]
                }
            })

        })

    })



    // it("redirects user to dashboard or / upon successful signup", () => {

    //     signup()

    // })

    // it("redirects user to /dashboard upon successful login", () => {

    //     login()

    // })

    // it("redirects user to /login upon failed login", () => {

    //     login()

    // })

    // it("redirects user to / or dashboard upon logout", () => {

    // })


})