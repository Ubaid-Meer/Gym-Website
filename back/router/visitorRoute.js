import express from "express"
import { getAllVisitor, signIn, signUp } from "../controller/visitorCont.js"

const router=express.Router()

router.post('/signup',signUp)
router.post('/signin',signIn)
router.get('/all',getAllVisitor)

export default router