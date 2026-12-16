const testSupabaseOrigin = "https://nwziiudvhjbpcndapoup.supabase.co"
const loopbackHosts = new Set(["localhost", "127.0.0.1", "[::1]"])

function readUrl(env, name) {
    try {
        return new URL(env[name])
    } catch {
        // URL parsing errors may include the original value, including credentials.
        throw new Error(`Set ${name} to a valid test URL.`)
    }
}

export function checkTestEnvironment(env = process.env) {
    if (env.NODE_ENV !== "test" || env.PORT !== "3001") {
        throw new Error("Set NODE_ENV=test and PORT=3001 before running Playwright.")
    }

    for (const name of ["SESSION_SECRET", "SUPABASE_SECRET_KEY"]) {
        if (!env[name]?.trim()) {
            throw new Error(`Missing ${name} in the test environment.`)
        }
    }

    const database = readUrl(env, "DATABASE_URL")
    const databaseName = database.pathname.slice(1)
    const allowedDatabase = databaseName === "file_uploader_test" ||
        (!env.CI && databaseName === "file_uploader")

    if (!["postgres:", "postgresql:"].includes(database.protocol) ||
        !loopbackHosts.has(database.hostname) || !allowedDatabase ||
        database.search || database.hash) {
        throw new Error("Use loopback PostgreSQL with no URL options. The database must be file_uploader_test in CI. Local runs also allow file_uploader.")
    }

    const supabase = readUrl(env, "SUPABASE_URL")
    if (supabase.origin !== testSupabaseOrigin || supabase.pathname !== "/" ||
        supabase.username || supabase.password || supabase.search || supabase.hash) {
        throw new Error("SUPABASE_URL must point to the allowlisted Supabase test project.")
    }
}

if (import.meta.main) {
    checkTestEnvironment()
}
