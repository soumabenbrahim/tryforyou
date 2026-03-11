const commandeModel = require("../models/commandeModel")
const factureModel = require("../models/factureModel")
const facture=require("../models/factureModel")
const createFacture=async(req,res)=>{
    try {
        //const {ref,remise,description}=req.body
        const newFacture=new facture(req.body)
        const saveFacture=await newFacture.save()
        await commandeModel.findByIdAndUpdate({_id:req.body.commandeId},{$set:{factureId:saveFacture._id}})
        return res.status(201).json({success:true,message:"facture ajouter",data:saveFacture})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const getAllFacture=async(req,res)=>{
    try {
        const factures=await facture.find()
        return res.status(200).json({success:true,message:"factures affecher",data:factures})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})

    }
}
const getFactureById=async (req,res)=>{
    try {
        const fact=await facture.findById(req.params.id)
        if(!fact){
            return res.status(404).json({success:false,message:'facture non  trouver'})
        }
        return res.status(200).json({success:true,message:"facture trouver",data:fact})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const updateFacture=async(req,res)=>{
    try {
        const fact=await facture.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!fact){
            return res.status(404).json({message:"facture non trouver"})
        }
        return res.status(200).json({success:true,message:"facture modifier",data:fact})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
const deletFacture=async(req,res)=>{
    try {
        const factureData=await facture.findById(req.params.id)
        if(!factureData){
            return res.status(404).json({message:"facture not found"})
        }
        if(factureData.commandeId){
            await commandeModel.updateOne({factureId:req.params.id},{$unset:{factureId:""}})
        }
        const fact=await facture.findByIdAndDelete(req.params.id)
        return res.status(200).json({success:true,message:"facture suprime"})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
module.exports={createFacture,getAllFacture,getFactureById,updateFacture,deletFacture}