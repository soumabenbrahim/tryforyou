const mongoose = require('mongoose')
const producteShema=new mongoose.Schema({
    ref:{type:String},
    prix:{type:Number},
    description:{type:String},
    image:{type:String},
    quantite:{type:Number},
    subCategorie:{type:mongoose.Types.ObjectId,ref:"subCategorie"},
    onlineOrderId:{type:mongoose.Types.ObjectId,ref:"onlineOrder"},
    providerId:{type:mongoose.Schema.Types.ObjectId,ref:"provider"}

})
module.exports=mongoose.model("product",producteShema)
