import Video from '../models/Video.js'

export const postVideo = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and Description are Required"
            })

        }
        if (!req.file) {
            return res.status(400).json({ message: "No file Uplaoded" })

        }

        const video = await Video.create({
            title,
            description,
            videoUrl: req.file.filename
        });
        res.status(201).json({
            message: "Video Uploaded Successfully",
            video
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ error: message.error })
    }
}

export const getAllVideos = async (req, res) => {
    try {
        const videos = await Video.find()
            .sort({ createdAt: -1 })
        res.json(videos)
    } catch (error) {
        console.error(error, "Can't Get the Videos")
        return res.status(500).json({ error: message.error })
    }
}