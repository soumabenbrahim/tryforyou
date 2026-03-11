const mongoose = require('mongoose')
const onlineOrderSchema=new mongoose.Schema({
    quantite:{type:Number},
    prix:{type:Number},
    producteId:{type:mongoose.Types.ObjectId,ref:"producte"},
    commandeId:[{type:mongoose.Types.ObjectId,ref:"commande"}]
})
module.exports=mongoose.model("onlineorder",onlineOrderSchema)

