import express from "express"
import { addUsers, getUsers } from "../controller/admitCont.js"
import { adminMiddleware } from "../middleware/isAdmin.js"
import authMiddleware from "../middleware/authMiddleware.js"

const router=express.Router()

router.post("/add",authMiddleware,adminMiddleware,addUsers)
router.get("/Allusers",authMiddleware,adminMiddleware,getUsers)

export default router;