import "dotenv/config"
import express from 'express'
import cors from 'cors'
import { connectDB } from "./config/db.js"
import visitorRoute from "./router/visitorRoute.js"
import admitRoute from "./router/admitRoute.js"
import videoRoute from "./router/videoRoute.js"
const PORT = process.env.PORT || 5000;

connectDB();

const app = express()

app.use(express.json())
app.use(cors());
app.use("/videos" ,express.static("public/videos"))
app.get("/", (req, res) => {
    res.send("Gym System Running ! ")
});
app.use("/api/auth",visitorRoute)
app.use("/api/user",admitRoute)
app.use("/api/post",videoRoute)


app.listen(PORT, () =>{
     console.log(`Server is Running On http://localhost:${PORT}`)
})
