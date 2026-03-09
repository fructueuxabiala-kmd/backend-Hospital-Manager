import {Router} from "express"
import { addReceptionnist, filterReceptionnists, getAll, getReceptionnistById, removeReceptionnist, updateReceptionnist } from "../controllers/receptionnists.js"

const router = Router()

// récupérer tout les Receptionnists
router.get("/getAll", getAll)

// filtrage les Receptionnists
router.get("/getReceptionnists", filterReceptionnists)

// récupérer le doctor avec son id
router.get("/:id", getReceptionnistById)

// ajouter un doctor
router.post("/addReceptionnist",addReceptionnist)

// supprimer un doctor
router.delete("/:id", removeReceptionnist)

// modifier les infos d'un docteur
router.put("/:id",updateReceptionnist)

export default router