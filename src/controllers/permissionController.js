import Prisma from "../../prisma/prisma.js";

export const index = async (req, res) =>{
    try{
         const permission = await Prisma.Permission.findMany({where: {deleted_at: null}, orderBy: { id: "desc" }});
         return res.status(200).json({message:"Permission has been successfully get", data:permission});
    }
    catch(err)
    {
        return res.status(500).json({message:err.message});
    }
}

export const store = async (req, res) => {
    try{
         const {menu_id, sub_menu_id, name, url, guard_name, status } = req.body;
         const userId = req.user?.userWithoutPassword?.id;
         const permission = await Prisma.Permission.create({data:{
            menu_id:menu_id,
            sub_menu_id:sub_menu_id ? sub_menu_id : null,
            name:name,
            url : url,
            guard_name:guard_name,
            status:parseInt(status),
            created_by:userId,
            updated_by:userId,
         }});
         return res.status(200).json({message:"Permission has been successfully stored", data:permission});
    }
    catch(err)
    {
        return res.status(500).json({message:err.message});
    }
}

export const view = async (req, res) => {
    try{
         const id = parseInt(req.params.id);
         const permission = await Prisma.Permission.findUnique({where:{id:id, deleted_at:null}});
         if(!permission)
         {
            return res.status(400).json({message:"Permission has not been found"});
         }
         return res.status(200).json({message:"Permission has been successfully get", data:permission});
    }
    catch(err)
    {
        return status(500).json({message:err.message});
    }
}

export const update = async (req, res) => {
    try{
        const {menu_id, sub_menu_id, name, url, guard_name, status } = req.body;
        const userId = req.user?.userWithoutPassword?.id;
        const id = parseInt(req.params.id);
        const permission = await Prisma.Permission.findUnique({where:{id:id, deleted_at:null}});
        if(!permission)
        {
           return res.status(400).json({message:"Permission has not been found"});
        }

        const permissionUpdate = await Prisma.Permission.update({where:{id:id}, data:{
            menu_id:menu_id,
            sub_menu_id:sub_menu_id ? sub_menu_id : null,
            name:name,
            url : url,
            guard_name:guard_name,
            status:parseInt(status),
            updated_by:userId,
        }})

        return res.status(200).json({message:"Permission has been successfully updated", data:permissionUpdate});
    }
    catch(err)
    {
        return res.status(500).json({message:err.message});
    }
}

export const destroy = async (req, res) => {
    try{
        const id = parseInt(req.params.id);
        const permission = await Prisma.Permission.findUnique({where:{id:id, deleted_at:null}});
        if(!permission)
        {
           return res.status(400).json({message:"Permission has not been found"});
        }

        const permissionUpdate = await Prisma.Permission.update({where : {id: id}, data: {deleted_at : new Date()}});
        return res.status(200).json({message:"Permission has been successfully deleted", data:permissionUpdate});
    }
    catch(err)
    {
        return res.status(500).json({message:err.message});
    }
}
