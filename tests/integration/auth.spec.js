import {test, expect} from "@playwright/test"

test.describe("Auth API", () => {

    test("returns 401 when the user is signed out", async ( { request }) => {

        // request is a user that isnt signed in
        // sends a request to receieve info as json about a user despite not being authenticated

        // act
        const response = await request.get("/api/user")

        // assert
        expect(response.status()).toBe(401)

        expect( await response.json()).toEqual({
            message: "Not authenticated"
        })

    })

})