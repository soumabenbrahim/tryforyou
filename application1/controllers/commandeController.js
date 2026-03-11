const commande=require("../models/commandeModel")
const customerModel = require("../models/customerModel")
const onlineOrderModel = require("../models/onlineOrderModel")
const mongoose = require("mongoose");
const createCommande=async(req,res)=>{
    try {
      console.log("Données reçues du client : ", req.body);
  if (!req.body.order || !req.body.customer) {
    return res.status(400).json({ message: "Données manquantes" });
  }
      if (!mongoose.Types.ObjectId.isValid(req.body.customer)) {
        return res.status(400).json({
          success: false,
          message: "ID du client invalide",
          data: null,
        });
      }
      // Convertir l'ID du client en ObjectId
      const customerId = new mongoose.Types.ObjectId(req.body.customer);
      const commandeData = {
        ...req.body,
        customer: customerId,
        order: req.body.order.map((order) => ({
          ...order,
          product: new mongoose.Types.ObjectId(order.product), // Convertir l'ID du produit en ObjectId
        })),
      };
      const mycommande = await commande(commandeData);
      await mycommande.save();
      res.status(200).json({
        success: true,
        message: "data created",
        data: mycommande,
      });
      await customerModel.findByIdAndUpdate(req.body.customer, {
        $push: { commande: mycommande },
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: "failed to create" + error,
        data: null,
      });
    }
  }

const getAllCommande=async(req,res)=>{
    try {
        const commandes=await commande.find()
        return res.status(200).json({success:true,message:"commandes affecher",data:commandes})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})

    }
}
const getCommandeById=async (req,res)=>{
    try {
        const command=await commande .findById(req.params.id).populate({
            path:"factureId",
            model:"facture"
        })
        if(!command){
            return res.status(404).json({success:false,message:'commande non  trouver'})
        }
        return res.status(200).json({success:true,message:"commande trouver",data:command})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const updateCommande=async(req,res)=>{
    try {
        const command=await commande.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!command){
            return res.status(404).json({message:"commande non trouver"})
        }
        return res.status(200).json({success:true,message:"comande modifier",data:command})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
const deletCommande=async(req,res)=>{
    try {
        const commandeData=await commande.findById(req.params.id)
        if(!commandeData){
            return res.status(404).json({message:"commande not found"})
        }
        const onlineOrderData =await onlineOrderModel.findById(commandeData.onlineOrderId)
        if(onlineOrderData && onlineOrderData.commandeId){
            onlineOrderData.commandeId=onlineOrderData.commandeId.filter(
                id=>id.toString()!==req.params.id
            )
            await onlineOrderData.save()
        }
        const customerData=await customerModel.findById(commandeData.customerId)
        if(customerData && customerData.commandeId){
            customerData.commandeId=customerData.commandeId.filter(
                id=>id.toString()!==req.params.id
            )
            await customerData.save()
        }
        const command=await commande.findByIdAndDelete(req.params.id)
        return res.status(200).json({success:true,message:"commande suprime"})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}
module.exports={createCommande,getAllCommande,getCommandeById,updateCommande,deletCommande}