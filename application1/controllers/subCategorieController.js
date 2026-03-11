const catégorieModel = require('../models/catégorieModel')
const subCategorie = require('../models/subCategorieModel')
const createSubCategorie=async(req,res)=>{
    try {
        
        const subcategorie=new subCategorie(req.body)
        const savedsubcategorie=await subcategorie.save()
        await catégorieModel.findByIdAndUpdate(req.body.categorieId,{$push:{subcategorieId:savedsubcategorie._id}})
        res.status(201).json({success:true,message:"subcategorie created",data:savedsubcategorie})
    } catch (error) {
        res.status(500).json({message:'subcategorie not created', success:false,error:err.message})
    }
}
const getAllSubCategorie=async(req,res)=>{
    try {
        const subcategorie=await subCategorie.find()
        res.status(200).json({success:true,data:subcategorie})
    } catch (error) {
        res.status(500).json({success:false,error:error.message})
    }
}
const getSubCategorie=async(req,res)=>{
    try {
        const subcategorie=await subCategorie.findById(req.params.id).populate("productId")
        if(!subcategorie){
            res.status(400).json({message:"subcategorie non trouver"})
        }
        res.status(200).json({message:"subcategorie trouver",success:true,data:subcategorie})
    } catch (error) {
        res.status(500).json({success:false,error:err.message})
    }
}
const deletsubCategorie=async(req,res)=>{
    try{
        const subCategorieData=await subCategorie.findById(req.params.id)
        if(!subCategorieData){
            return res.status(404).json({message:"subcategorie not found"})
        }
        const categoriedata=await catégorieModel.findById(subCategorieData.categorieId)
        if(categoriedata && categoriedata.subcategorieId){
            categoriedata.subcategorieId=categoriedata.subcategorieId.filter(
                id=>id.toString()!==req.params.id
            )
            await categoriedata.save()
        }
        const deleted=await subCategorie.findByIdAndDelete(req.params.id)
        return res.status(200).json({success:true,message:"subcategorie supprimer"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}
const updateSubCtegorie=async(req,res)=>{
    try{
        const update=await subCategorie.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'subcategorie introuvable',success:false})
    }
    return res.status(200).json({success:true,data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createSubCategorie,getAllSubCategorie,getSubCategorie,deletsubCategorie,updateSubCtegorie}
