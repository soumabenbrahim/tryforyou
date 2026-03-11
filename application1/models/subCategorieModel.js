const mongoose=require('mongoose')
const subCategorieSchema=new mongoose.Schema({
    name:{type:String},
    description:{type:String},
    categorieId:{type:mongoose.Schema.Types.ObjectId,ref:"catégorie"},
    productId:[{type:mongoose.Schema.Types.ObjectId,ref:"product"}]
})
module.exports=mongoose.model('subCategorie',subCategorieSchema)
