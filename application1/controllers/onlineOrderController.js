const onlineOrder = require("../models/onlineOrderModel")
const producteModel = require("../models/producteModel")
const createOnlineOrder=async(req,res)=>{
    try {
        const {quantite,prix}=req.body
        const newOrder= new onlineOrder(req.body)
        const savedOnlineOrder = await newOrder.save()
        await producteModel.findByIdAndUpdate(req.body.producteId,{$push:{onlineOrderId:savedOnlineOrder._id}})
        return res.status(201).json({success:true,message:'your order is create successfully',data:savedOnlineOrder})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
    
}
const getAllOnlineOrder=async(req,res)=>{
    try {
        const orders=await onlineOrder.find()
        return res.status(200).json({success:true,message:'all orders',data:orders})
    } catch (error) {
        return res.status(500).json({success:true,message:error.message})
    }
}
const getOrderById=async (req,res)=>{
    try {
        const order =await onlineOrder.findById(req.params.id)
        if(!order){
            return res.status(404).json({success:false,message:"order introuvable"})
        }
        return res.status(200).json({success:true,message:"order trouver",data:order})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const updateOnlineOrder=async(req,res)=>{
    try {
        const onlineOrder =await onlineOrder.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!onlineOrder){
            return res.status(404).json({success:false,message:"order introuvable"})
        }
        return res.status(200).json({success:true,message:"order trouve",data:onlineOrder})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
const deletOnlineOrder=async(req,res)=>{
    try {
        const onlineOrderData =await onlineOrder.findById(req.params.id)
        if(!onlineOrderData){
            return res.status(404).json({message:"online order not found"})
        }
        /*const productData=await producteModel.findById(onlineOrderData.producteId)
        if(productData && productData.onlineOrderId){
            productData.onlineOrderId=productData.onlineOrderId.updateOne(
                id=>id.toString()!==req.params.id
            )
            await productData.save()
        }*/
       if(onlineOrderData.producteId){
        await producteModel.updateOne({onlineOrderId:req.params.id},{$pull:{onlineOrderId:req.params.id}})
       }
        const deletOrder=await onlineOrder.findByIdAndDelete(req.params.id)
        return res.status(200).json({success:true,message:"order supprime"})
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
}
module.exports={createOnlineOrder,getAllOnlineOrder,getOrderById,updateOnlineOrder,deletOnlineOrder}
