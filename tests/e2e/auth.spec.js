import {test, expect} from "@playwright/test"
import { randomUUID } from "node:crypto"
import { request } from "node:http"
import { prisma } from "../../backend/lib/prisma"
import { buffer } from "node:stream/consumers"
import { supabase } from "../../backend/lib/supabase"

// Tests that simulate real user behavior interaction with the app's frontend and backend

// page represents the browser tab that playwright controls

test.describe("Authentication", () => {

    test("user can access the login page", async ({page}) => {

        // act
        await page.goto("/login")


        await expect(page).toHaveURL("/login")

        await expect(
            page.locator('input[name="username"]')
        ).toBeVisible()

            await expect(
            page.locator('input[name="password"]')
        ).toBeVisible()

    })


})






test.describe("File management", () => {

    const username = `test${randomUUID().replaceAll("-","")}`
    const password = "TestPassword123"

    // beforeAll executes before any other tests run
    // beforeEach executes before each test inside its scope or test.describe() group
    // useful for signing a user up then testing an authenticated page with that user
    // A test isnt actually ran or checked but is created to support a checked test
    test.beforeAll( async ({request}) => {

        const response = await request.post("/sign_up", {
            data: {
                username,
                email: `${username}@example.com`,
                password,
                confirmPassword: password
            },
            maxRedirects: 0
        })

        expect(response.status()).toBe(302)

    } )

    // 


    test("login, create a folder, and upload a text.txt and logout", async ({request}) => {
        
        // Login
        const loginRequest = await request.post("/login",{
            data: {
                username,
                password
            },
            maxRedirects: 0
        })

        expect(loginRequest.headers().location).toBe("/dashboard.html") // successful redirect

        // Create Folder

        const createFolderRequest = await request.post("/api/folders", {
            data: {
                name: "cool folder"
            }, maxRedirects: 0
        })

        expect(createFolderRequest.status()).toBe(201)
        
        const folder = await createFolderRequest.json()

        expect(folder.name).toBe("cool folder")
        expect(folder.id).toBeDefined()

        // Upload file

        const uploadFileRequest = await request.post(`/api/folders/${folder.id}/files`,{
            multipart: {
                file: {
                    name: "text.txt",
                    mimeType: "text/plain",
                    buffer: Buffer.from("Hello World!")
                }
            }

        })

        expect(uploadFileRequest.status()).toBe(201)

        const uploadResponse = await uploadFileRequest.json()

        expect(uploadResponse.name).toBeDefined()

        const storedFile = await prisma.file.findUnique({
            where: {
                id: uploadResponse.id
            }
        })

        expect(storedFile).not.toBeNull()

        // Check if the the file exists in Supabase storage
        const {data, error} = await supabase.storage
            .from("user-files")
            .exists(storedFile.storage_path)

        expect(error).toBeNull
        expect(data).toBe(true)

        // logout

        const logoutRequest = await request.post("/logout", {
            maxRedirects: 0
        })

        expect(logoutRequest.headers().location).toBe("/")



    })

    test.afterAll(async ({request}) => {

        const user = await prisma.user.findUnique({
            where: {
                name: username
            },
            include: {
                folders: true
            }
        })

        if (!user) {
            console.log("No test account found")
            return
        }

        // authenticate the user 
        const loginResponse = await request.post("/login", {
            data: {
                username,
                password
            },
            maxRedirects: 0
        })

        // Confirm that the request was redirected to /dashboard.html (successful redirect)
        expect(loginResponse.headers().location).toBe("/dashboard.html")
    
        for (const folder of user.folders) {
            const deleteFolderResponse = await request.delete(`/api/folders/${folder.id}`)

            expect(deleteFolderResponse.status()).toBe(204)

        }

        // destroy cleanup session

        const logoutRequest = await request.post("/logout", {
            maxRedirects: 0
        })

        expect(logoutRequest.headers().location).toBe("/")


        await prisma.user.delete({
            where: {
                id: user.id
            }
        })

    })

})

