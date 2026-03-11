const mongoose=require('mongoose')
const factureSchema=new mongoose.Schema({
    ref:{type:String},
    remise:{type:Number},
    description:{type:String},
    commandeId:{type:mongoose.Types.ObjectId,ref:"commande"}
})
module.exports=mongoose.model("facture",factureSchema)
