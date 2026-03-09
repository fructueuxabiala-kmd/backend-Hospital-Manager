import {Router} from "express"
import { addDoctor, filterDoctors, getAll, getDoctorsById, removeDoctor, updateDoctor } from "../controllers/doctors.js"

const router = Router()

// récupérer tout les doctors
router.get("/getAll", getAll)

// filtrage les doctors
router.get("/getDoctors", filterDoctors)

// récupérer le doctor avec son id
router.get("/:id", getDoctorsById)

// ajouter un doctor
router.post("/addDoctor",addDoctor)

// supprimer un doctor
router.delete("/:id", removeDoctor)

// modifier les infos d'un docteur
router.put("/:id",updateDoctor)

export default router