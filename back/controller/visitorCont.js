import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Visitor from '../models/Visitor.js';


export const signUp = async (req, res) => {
    try {
        const { name, email, password,role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All Field Are Required" })
        }
        const visitor = await Visitor.findOne({ email })

        if (visitor) {
            return res.status(400).json({ message: "Email Already Exist" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newVisitor = await Visitor.create({
            visitor,
            name,
            email,
            password: hashedPassword,
            role:"user"
        })

        res.status(201).json(
            {
                message: "User Created Successfully",
                visitor

            }

        )
    } catch (error) {
        console.error(error)

    }
}

    export const signIn = async (req, res) => {
        console.log("SignIn route hit");

        try {
            console.log(req.body);

            const { email, password } = req.body;
                console.log("Finding user...");


            const visitor = await Visitor.findOne({ email })
                console.log("User found:", visitor);
                
                if (!visitor) {
                    return res.status(404).json({ message: "User Not Found" })
                }
                console.log("Comparing password...");
            const isMatch = await bcrypt.compare(password, visitor.password)
                console.log("Password compared");

            console.log("Comparing passwords...");
            if (!isMatch) {
                return res.status(404).json({ message: "Invalid Credential" })
            }

            const token = jwt.sign(
                { id: visitor._id },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            )
                console.log("Sending response...");

            res.json({
                message: "SignIn Successfully",
                token,
                visitor,
                
            })
        } catch (error) {
            console.error(error);
        res.status(500).json({ message: error.message });
        }
    }

    export const getAllVisitor=async(req,res)=>{
        try {
            const visitor=await Visitor.find()
            .sort({createdAt:-1});

            res.json(visitor);

        } catch (error) {
            console.error("can't Fetch visitor Data" ,error)

        }
    }