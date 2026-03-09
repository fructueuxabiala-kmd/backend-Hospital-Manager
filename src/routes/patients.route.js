import {Router} from "express"
import { addPatient, filterPatients, getAll, getPatientsById, removePatient, updatePatient } from "../controllers/patients.js"

const router = Router()

// récupérer tout les Patients
router.get("/getAll", getAll)

// filtrage les Patients
router.get("/getPatients", filterPatients)

// récupérer le Patient avec son id
router.get("/:id", getPatientsById)

// ajouter un Patient
router.post("/addPatient",addPatient)

// supprimer un Patient
router.delete("/:id", removePatient)

// modifier les infos d'un docteur
router.put("/:id",updatePatient)

export default router