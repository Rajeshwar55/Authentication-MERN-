
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import userModel from "../models/userModel.js";

export const register = async (req,res)=>{

  const{name,email,password} = req.body;

  if( !name || !password || !email){
    return res.json({success:false, message: "missing details"})
  }
  try {

    const existingUser = await userModel.findOne({email});
    if(existingUser){
      res.json({success:false, message: "user already exist"})
    }
    const hashedpassword = await bcrypt.hash(password,10);

    const user = new userModel({name,email,password:hashedpassword});
    await user.save();

    const token = jwt.sign({id: user._id},process.env.JWT_SECRET,{expiresIn: '7d'})
    res.cookie('token',token,{
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === 'production'? 'none': 'strict',
      maxAge: 7*24*60*60*1000
        })
        res.json({success:true})

  } catch (error) {
    res.json({success:false, message:error.message})
  }
}
export const login = async (req,res)=>{
  const{email,password} = req.body;
  if(!email || !password){
    res.json({success:false , message: "email and password both are required"})
  }
  try {
    const user = userModel.findOne({email});
    if(!user){
      res.json({success:false, message: "user not found"})
    }
    const isMatch = bcrypt.compare(password,user.password)
    if(!isMatch){
      res.json({success:false, message:"invalid password"})
    }
        const token = jwt.sign({id: user._id},process.env.JWT_SECRET,{expiresIn: '7d'})
    res.cookie('token',token,{
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === 'production'? 'none': 'strict',
      maxAge: 7*24*60*60*1000
        })
        res.json({success:true})

  } catch (error) {
    res.json({success:false, message: error.message})
  }
}
export const logout = async (req,res)=>{
   try {
     res.clearCookie('token',{
         httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === 'production'? 'none': 'strict',
     })
     res.json({success:true, message: "logout successfully"})
   } catch (error) {
    res.json({success:false, message:error.message})
   }
}