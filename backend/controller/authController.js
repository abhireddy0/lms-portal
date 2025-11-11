import User from "../model/UserModel.js"
import validator from 'validator'
import bcrypt from "bcryptjs"
import genToken from "../config/token.js"
import { use } from "react"



export const Signup = async (req,res)=>{
    try {
        const {name,email,password,role} = req.body
        let existUser = await User.findOne({email})
        if(existUser){
            return res.status(400).json({message:"user already exist"})
        }

        if(!validator.isEmail(email)){
            return res.status(400).json({message:"Enter valid email"})
        }
        if(password.length < 8){
            return res.status(400).json({message:"enter strong password"})
        }
        

        let hashPassword = await bcrypt.hash(password,10)
        const user = await User.create({
            name,
            email,
            password:hashPassword,
            role
        })
    
        
        let token = await genToken(user._id)
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            samesite:"Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 
        })
       return res.status(201).json(user)



        
    } catch (error) {
            return res.status(500).json({message:`SIGNUP ERROR ${error}`})
    }
}

export const login = async (req,res)=>{
    try {
       const {email,password} = req.body
       let user = await  User.findOne({email})
       if(!user){
        return res.status(404).json({message:"User Not found"})
       }
       let isMatch = await bcrypt.compare(password,user.password)
       if(!isMatch){
         return res.status(400).json({message:"Incorrect Password"})
       }
         let token = await genToken(user._id)
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            samesite:"Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 
        })
       return res.status(201).json(user)

       
    } catch (error) {
             return res.status(500).json({message:`LOGIN ERROR ${error}`})
    }

}
export const logout = async (req,res)=>{
    try {
        await res.clearCookie("token")
               return res.status(201).json({message:"lOGOUT SUCCESFULLY"})
    } catch (error) {
               return res.status(500).json({message:`LOGOUT ERROR ${error}`})
    }
}