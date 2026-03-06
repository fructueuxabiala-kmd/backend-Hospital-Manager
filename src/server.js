import app from "./app.js"

const port = 3080;

app.listen(`${port}`,()=>{
    console.log(`Server démarré sur http://localhost:${port}`)
})