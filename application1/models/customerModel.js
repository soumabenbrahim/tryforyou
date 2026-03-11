const mongoose=require('mongoose')
const userModel=require('./userModel')
const customerSchema=new mongoose.Schema({
    picture:{type:String},
    adress:{type:String},
    city:{type:String},
    cin:{type:Number},
    commandeId:[{type:mongoose.Schema.Types.ObjectId,ref:"commande"}]
})
userModel.discriminator('customer',customerSchema)
module.exports=mongoose.model("customer")