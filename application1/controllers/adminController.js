const admin=require("../models/adminModel")
const createAdmin=async(req,res)=>{
    try{
        const {fullname,email,password,phone,image}=req.body
        const newAdmin=new admin(req.body)
        await newAdmin.save()
        res.status(201).json({message:'admin created',success:true,data:newAdmin})
    }
    catch(err){
        res.status(500).json({message:'admin not created', success:false,error:err.message})
    }

}
const getAllAdmin = async(req,res)=>{
    try{
        const admins =await admin.find()
        res.status(200).json({success:true,data:admins})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
}
const getAdminById=async(req,res)=>{
    try{
        const Admin= await admin.findById(req.params.id)
        if(!Admin){
            res.status(404).json({message:"admin non trover"})
        }
        res.status(200).json({message:"admin trouver",success:true,data:Admin})
    }
    catch(err){
        res.status(500).json({success:false,error:err.message})
    }
   
}
const deletAdmin=async(req,res)=>{
    try{
        const deleted=await admin.findByIdAndDelete(req.params.id)
        if(!deleted)
            return res.status(404).json({success:false,message:"id non trouver"})
        return res.status(200).json({success:true,message:"admin supprimer"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}
const updateAdmin=async(req,res)=>{
    try{
        const update=await admin.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'admin introuvable',success:false})
    }
    return res.status(200).json({success:true,data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createAdmin,getAllAdmin,getAdminById,updateAdmin,deletAdmin}
