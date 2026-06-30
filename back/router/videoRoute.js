import express from "express"
import { getAllVideos, postVideo } from "../controller/videoCont.js"
import upload from "../middleware/upload.js"
import authMiddleware from "../middleware/authMiddleware.js"
import { adminMiddleware } from "../middleware/isAdmin.js"

const router=express.Router();

router.post("/video/upload",authMiddleware,adminMiddleware,upload.single('video'),postVideo)
router.get("/video",getAllVideos)


export default router