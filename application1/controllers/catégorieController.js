const Catégorie = require('../models/catégorieModel')
const createcatégorie=async(req,res)=>{
    try{
        const {name,description}=req.body
        const catégorie=new Catégorie({name,description})
        await catégorie.save()
        res.status(201).json({message:'catégorie created',success:true,data:catégorie})
    }
    catch(err){
        res.status(500).json({message:'catégorie not created', success:false,error:err.message})
    }

}
const getAllCatégorie = async(req,res)=>{
    try{
        const catégories =await Catégorie.find().populate("subcategorieId")
        res.status(200).json({success:true,data:catégories})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
}
const getcatégorieById=async(req,res)=>{
    try{
        const catégorie= await Catégorie.findById(req.params.id)
        if(!catégorie){
            res.status(404).json({message:"catégorie non trover"})
        }
        res.status(200).json({message:"catégorie trouver",success:true,data:catégorie})
    }
    catch(err){
        res.status(500).json({success:false,error:err.message})
    }
   
}
const deletCatégorie=async(req,res)=>{
    try{
        const deleted=await Catégorie.findByIdAndDelete(req.params.id)
        if(!deleted)
            return res.status(404).json({success:false,message:"id non trouver"})
        return res.status(200).json({success:true,message:"categorie supprimer"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}
const updateCtégorie=async(req,res)=>{
    try{
        const update=await Catégorie.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'categorie introuvable',success:false})
    }
    return res.status(200).json({success:true,data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createcatégorie,getAllCatégorie,getcatégorieById,deletCatégorie,updateCtégorie}
