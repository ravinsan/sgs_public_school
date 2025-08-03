import Prisma from "../../prisma/prisma.js";

export const index = async (req, res) =>{
    try{
          const roles = await Prisma.Role.findMany({where: {deleted_at: null}});
          return res.status(200).json({message: "Roles have been fetched successfully", data: roles});
    }
    catch(error){
        return res.status(500).json({message: error.message});
    }
}

export const store = async (req, res) =>{
    try{
         const {name, status} = req.body;
         const role = await Prisma.role.create({data: {name:name, status: parseInt(status, 10)}});
         return res.status(200).json({message: "Role has been created successfully", data: role});
    }
    catch(error){
        return res.status(500).json({message: error.message});
    }
}

export const show = async (req, res) => {
    try{
          const id = parseInt(req.params.id);
          const role = await Prisma.Role.findUnique({where: {id: id, deleted_at: null}});
          if(!role){
            return res.status(404).json({message: "Role has been not found"});
          }
          return res.status(200).json({message: "Role has been fetched successfully", data: role});
    }
    catch(error){
        return res.status(500).json({message: error.message});
    }
}

export const update = async (req, res) => {
    try{
          const id = parseInt(req.params.id);
          const role = await Prisma.Role.findUnique({where: {id: id, deleted_at: null}});
          if(!role){
            return res.status(404).json({message: "Role has been not found"});
          }
          const roleupdate = await Prisma.Role.update({where: {id: id}, data: req.body});
          return res.status(200).json({message: "Role has been updated successfully", data: roleupdate});
    }
    catch(error){
        return res.status(500).json({message: error.message});
    }
}

export const destroy = async (req, res) => {
    try{
          const id = parseInt(req.params.id);
          const role = await Prisma.Role.findUnique({where: {id: id, deleted_at: null}});
          if(!role){
            return res.status(404).json({message: "Role has been not found"});
          }
          const roleupdate = await Prisma.Role.update({where: {id: id}, data: {deleted_at: new Date()}}); 
          return res.status(200).json({message: "Role has been deleted successfully", data: roleupdate});
    }
    catch(error){
        return res.status(500).json({message: error.message});
    }
}

export const statusChange = async (req, res) => {
    try{
          const id = parseInt(req.params.id);
          const role = await Prisma.Role.findUnique({where: {id: id, deleted_at: null}});
          if(!role){
            return res.status(404).json({message: "Role has been not found"});
          }
          const roleupdate = await Prisma.Role.update({where: {id: id}, data: {status: role.status ? 0 : 1}}); 
          return res.status(200).json({message: "Role status has been changed successfully", data: roleupdate});
    }
    catch(error){
        return res.status(500).json({message: error.message});
    }
}