import Prisma from "../../prisma/prisma.js";
import slugify from "slugify";

export const index = async (req, res) => {
    try{
         const menu = await Prisma.Menu.findMany({where: {deleted_at: null}, orderBy: { id: "desc" }});
         return res.status(200).json({message: "Menu has been fetched successfully", data: menu});
    }
    catch(err)
    {
        return res.status(500).json({message: err.message});
    }
}

const generateUniqueSlug = async (title) => {
    let baseSlug = slugify(title, { 
        lower: true, 
        strict: true, 
        locale: 'en'
    });

    let slug = baseSlug;
    let count = 1;

    // Check if the slug exists in the database
    while (await Prisma.Menu.findFirst({ where: { slug } })) {
        slug = `${baseSlug}-${count}`;
        count++;
    }

    return slug;
};


export const store = async (req, res) => {
    try{
          const userId = req.user?.userWithoutPassword?.id;
          const { name, slug, url, parent_id, order_id, icon_code, status } = req.body;
          const slugable = await generateUniqueSlug(name);
          const menu = await Prisma.Menu.create({data:{
                name : name,
                slug : slugable ? slugable : slug,
                url  : url,
                parent_id : parent_id ? parent_id : null,
                order_id : order_id ? parseInt(order_id) : null,
                icon_code : icon_code,
                status : parseInt(status), 
                created_by : userId,
                updated_by : userId,
                
          }});

          return res.status(200).json({message:"Menu has been successully stored", data:menu});
    }
    catch(err)
    {
        return res.status(500).json({message: err.message});
    }
}

export const show = async (req, res) => {
    try{
         const id = parseInt(req.params.id);
         const menu = await Prisma.Menu.findUnique({where:{id, id, deleted_at: null}});
         if(!menu)
         {
            return res.status(400).json({message:"Menu has not been found"});
         }

         return res.status(200).json({message:"Menu has been successfully get", data:menu});
    }
    catch(err)
    {
        return res.status(500).json({message:err.message});
    }
}

export const update = async (req, res) => {
    try{
          const userId = req.user?.userWithoutPassword?.id;
          const id = parseInt(req.params.id);
          const { name, slug, url, parent_id, order_id, icon_code, status } = req.body;
          const menu = await Prisma.Menu.findUnique({where:{id, id, deleted_at: null}});
          if(!menu)
          {
            return res.status(400).json({message:"Menu has not been found"});
          }

          // Generate slug only if the name has changed
          let updatedSlug = menu.name !== name ? await generateUniqueSlug(name) : menu.slug;


          const menuUpdate = await Prisma.Menu.update({where: {id: id}, data: {
                name : name,
                slug : updatedSlug,
                url  : url,
                parent_id : parent_id ? parent_id : null,
                order_id : order_id ? parseInt(order_id) : null,
                icon_code : icon_code,
                status : parseInt(status), 
                updated_by : userId,
          }});
          return res.status(200).json({message:"Menu has been successfully updated", data:menuUpdate});
    }
    catch(err)
    {
        return res.status(500).json({message:err.message});
    }
}

export const destroy = async (req, res) => {
    try{
        const id = parseInt(req.params.id);
        const menu = await Prisma.Menu.findUnique({where:{id, id, deleted_at: null}});
        if(!menu)
        {
          return res.status(400).json({message:"Menu has not been found"});
        }
        const menuupdate = await Prisma.Menu.update({where: {id: id}, data: {deleted_at: new Date()}}); 
        return res.status(200).json({message:"Menu has been successfully deleted", data:menuupdate});
    }
    catch(err)
    {
        return res.status(500).json({message:err.message});
    }
}