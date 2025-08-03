import Prisma from "../../prisma/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
    try{
          const {email, password} = req.body;
          if(!email || !password){
            return res.status(400).json({message: "Email and password are required"});  
          }

          const user = await Prisma.user.findUnique({
            where: {
                email: email
            }
          });

          if(!user){
            return res.status(404).json({message: "User not found"});
          }

          const isPasswordValid = await bcrypt.compare(password, user.password);
          
          if(!isPasswordValid){
            return res.status(401).json({message: "Invalid password"});
          }
          
          const { password: _, ...userWithoutPassword } = user;
          const token = jwt.sign({userWithoutPassword,}, process.env.JWT_SECRET, {expiresIn: "12000h"});

          return res.status(200).json({message: "User logged in successfully", data: userWithoutPassword, token});
    }
    catch(error){
        return res.status(500).json({message: error.message});
    }
}