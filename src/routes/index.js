import { Router } from "express";
import patientsRoutes from "./patients.route.js"
import usersRoutes from "./users.route.js"
import doctorsRoutes from "./doctors.route.js"
import receptionnistsRoutes from "./receptionnists.route.js"
import appointmentsRoutes from "./appointments.route.js"
const router = Router()

router.use("/patients",patientsRoutes)
router.use("/users",usersRoutes)
router.use("/doctors", doctorsRoutes)
router.use("/receptionnists", receptionnistsRoutes)
router.use("/appointments",appointmentsRoutes)

export default router