import express from "express"
import routes from "./routes/index.js"
import cors from "cors"
const app = express()
app.use(express.json())

// pour permettre l'accès à mon api depuis le front-end
app.use(cors())

//  test pour vérifier le bon démarrage du server
app.get("/", (req,res)=> {
    res
    .status(200)
    .json({message: "Bienvenue sur notre base de donnée!!"})
})

// je définie une route de base pour toutes les routes api
app.use("/api", routes)

app.use((req, res) => {
  res.status(404).json({
    message: "Route introuvable"
  })
})

export default app