import { expect, test, vi } from "vitest";
import { getCurrentUser } from "../../backend/controllers/authController";

// Individual Test Message Name
test("returns 401 when the user is signed out", () => {
    // Mock data
    const req = {
        isAuthenticated: vi.fn().mockReturnValue(false)
    }

    const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn()
    }

    // Call tested function with mock data

    getCurrentUser(req,res)

    // Verify expected results with expect(returnedData) with assertion
    expect(res.status).toHaveBeenCalledWith(401)
    expect(res.json).toHaveBeenCalledWith({message: "Not authenticated"})

})