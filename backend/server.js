import app from "./app.js"

const PORT = process.env.PORT || 3000

app.listen(PORT, (e) => {

    if (e) {throw e}
    console.log(`Listening on http://localhost:${PORT}`)

})