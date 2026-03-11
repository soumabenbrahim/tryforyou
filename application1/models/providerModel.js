const mongoose=require('mongoose')
const userModel=require('./userModel')
const providerSchema=new mongoose.Schema({
    matricule:{type:String},
    company:{type:String},
    service:{type:String},
    picture:{type:String},
    producteId:[{type:mongoose.Schema.Types.ObjectId,ref:"product"}]
})
userModel.discriminator("provider",providerSchema)
module.exports=mongoose.model("provider")