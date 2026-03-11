const producteModel = require("../models/producteModel")
const producte = require("../models/producteModel")
const providerModel = require("../models/providerModel")
const subCategorieModel = require("../models/subCategorieModel")
const mongoose = require("mongoose");
const createProducte=async (req,res)=>{
    try{
        //const {ref,prix,description,quantite,catégorie}=req.body
        if(req.file){
            req.body.image=req.file.filename
        }
        const newProducte=new producte(req.body)
        const savedproduct = await newProducte.save()
        await subCategorieModel.findByIdAndUpdate({_id:req.body.subCategorie},{$push:{productId:savedproduct._id}})
        await providerModel.findByIdAndUpdate({_id:req.body.providerId},{$push:{producteId:savedproduct._id}})
        return res.status(201).json({success:true,message:'produit ajouter',data:savedproduct})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
}
const getAllProduct=async (req,res)=>{
    try {
        const products=await producte.find()
        return res.status(200).json({success:true,message:"produit affecher",data:products})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const getById=async (req,res)=>{
    try {
        const product=await producte.findById(req.params.id)
        if(!product){
            return res.status(404).json({success:false,message:'product non  trouver'})
        }
        return res.status(200).json({success:true,message:"produit trouver",data:product})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const updateProduct=async(req,res)=>{
    try {
        const exicteProducte=await producte.findById(req.params.id)
        if(!exicteProducte){
            return res.status(404).json({success:false,message:"producte not found"})
        }
        if(req.file){
            req.body.image=req.file.filename
        }
        else{
            req.body.image=exicteProducte.image
        }
        const product=await producte.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!product){
            return res.status(404).json({message:"produit non trouver"})
        }
        return res.status(200).json({success:true,message:"produit modifier",data:product})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
const deletProduct=async(req,res)=>{
    try {
        const productData=await producte.findById(req.params.id)
        if(!productData){
            return res.status(404).json({message:"producte not found"})
        }
        const subCategorieData =await subCategorieModel.findById(productData.subCategorie)
        if(subCategorieData && subCategorieData.productId){
            subCategorieData.productId=subCategorieData.productId.filter(
                id=>id.toString()!==req.params.id
            )
            await subCategorieData.save()
        }
        const productdata=await producteModel.findById(req.params.id)
        if(!productdata){
            return res.status(404).json({message:"producte not found"})
        }
        const providerData=await providerModel.findById(productdata.providerId)
        if(providerData && providerData.producteId){
            providerData.producteId=providerData.producteId.filter(
                id=>id.toString()!==req.params.id
            )
            await providerData.save()
        }
        const deletproduct=await producte.findByIdAndDelete(req.params.id)
        return res.status(200).json({success:true,message:"produit suprime"})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
const getProductByProvider= async (req, res) => {
  try {
    const providerId = req.params.providerId;
    // Vérification si l'ID est valide
    if (!mongoose.Types.ObjectId.isValid(providerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid provider ID",
        data: null,
      });
    }
    // Récupérer tous les produits liés à ce provider
    const products = await producte.find({ providerId: providerId })
      .populate("subCategory")   // optionnel pour avoir plus d’infos
    if (!products || products.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No products found for this provider",
        data: [],
      });
    }
    res.status(200).json({
      success: true,
      message: "Products found",
      data: products,
    });
  } catch (error) {
    console.error("Error fetching products by provider:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      data: null,
    });
  }
}

module.exports={createProducte,getAllProduct,getById,updateProduct,deletProduct,getProductByProvider}
