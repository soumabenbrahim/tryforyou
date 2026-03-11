const mongoose=require('mongoose')
const catégorieSchema=new mongoose.Schema({
name:{type:String},
description:{type:String},
subcategorieId:[{type:mongoose.Schema.Types.ObjectId,ref:"subCategorie"}]
})
module.exports=mongoose.model('catégorie',catégorieSchema)
