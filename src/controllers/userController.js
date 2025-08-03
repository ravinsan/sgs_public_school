import Prisma from "../../prisma/prisma.js";
import bcrypt from "bcryptjs";

export const index = async (req, res) => {
    try{
          const users = await Prisma.User.findMany({
               where: {deleted_at: null}, orderBy: { id: "desc" },
               include: {
                    role: { select: { name: true } }
                }
          });
          const data = users.map(({ password, role, department, ...rest }) => ({
               ...rest,
               role_name: role?.name || null
           }));
          return res.status(200).json({message: "Users fetched successfully", data: data});
    }
    catch(error){
         return res.status(500).json({message: error.message});
    }
} 

export const store = async (req, res) => {
    try{
          const {name, email, password, mobile, status, role_id, department_id, punch_status} = req.body;
          const hashedPasswords = await bcrypt.hash(password, 10);

          const user = await Prisma.User.create({data: {name: name, email: email, password: hashedPasswords, mobile: mobile, status: status, role_id: role_id}});
          return res.status(200).json({message: "User created successfully", data: user});
    }
    catch(error){
         return res.status(500).json({message: error.message});
    }
}

export const show = async (req, res) =>{
    try{
         const id = parseInt(req.params.id);
         const user = await Prisma.User.findUnique({where: {id: id, deleted_at: null}});
          if(!user){
            return res.status(404).json({message: "User has been not found"});
          }
         return res.status(200).json({message: "User fetched successfully", data: user});
    }
    catch(error){
         return res.status(500).json({message: error.message});
    }
}

export const update = async (req, res) => {
    try{
          const id = parseInt(req.params.id);
          const user = await Prisma.User.findUnique({where: {id: id, deleted_at: null}});
          if(!user){
            return res.status(404).json({message: "User has been not found"});
          }
          const userupdate = await Prisma.User.update({where: {id: id}, data: req.body});
          return res.status(200).json({message: "User updated successfully", data: userupdate});
    }
    catch(error){
         return res.status(500).json({message: error.message});
    }
}

export const destroy = async (req, res) => {
    try{
          const id = parseInt(req.params.id);
          const user = await Prisma.User.findUnique({where: {id: id, deleted_at: null}});
          if(!user){
            return res.status(404).json({message: "User has been not found"});
          }
          const updatedUser = await Prisma.user.update({
               where: { id },
               data: { deleted_at: new Date() } 
           });
   

          return res.status(200).json({message: "User deleted successfully", data: user});
    }
    catch(error){
         return res.status(500).json({message: error.message});
    }
}

export const statusChange = async (req, res) => {
    try{
          const id = parseInt(req.params.id);
          const user = await Prisma.User.findUnique({where : {id: id, deleted_at: null}});
         
          if(!user){
            return res.status(404).json({message: "User has been not found"});
          }
          
          const userdata = await Prisma.User.update({where: {id: id}, data: {status: user.status ? 0 : 1}});
          return res.status(200).json({message: "User status changed successfully", data:userdata});
    }
    catch(error){
         return res.status(500).json({message: error.message});
    }
}

export const passwordChange = async (req, res) => {
     try{
          const {password, confirm_password} = req.body;
          const id = parseInt(req.params.id);
          const user = await Prisma.user.findUnique({where : {id: id, deleted_at: null}});
          if(!user){
            return res.status(404).json({message: "User has been not found"});
          }

          if(password !== confirm_password){
            return res.status(400).json({message: "Passwords do not match"});
          }

          const hashedPasswords = await bcrypt.hash(password, 10);
          const userdata = await Prisma.User.update({where: {id: id}, data: {password: hashedPasswords}});
          return res.status(200).json({message: "Your password has been successfully changed", data:userdata});
     }
     catch(error){

     }
}