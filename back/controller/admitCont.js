import AdmitUser from "../models/AdmitUser.js";
import Counter from "../models/CountUser.js";


export const addUsers = async (req, res) => {
    try {
        const { userName, fatherName, phone, address,role } = req.body;

        let counter = await Counter.findOneAndUpdate(
            { name: "userId" },
            { $inc: { value: 1 } },
            { returnDocument: true, upsert: true }//create new if not exist
        )
        const user = await AdmitUser.create({
            userName,
            fatherName,
            phone,
            address,
            counter: counter.value,
            role,
        })
        res.json(user)
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating user" });
    }
}

export const getUsers=async(req,res)=>{
    try {
        const users=await AdmitUser.find()
        .sort({createdAt:-1});
        

        res.status(200).json(users)

    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Error to Fetch User Data"})
    }
}