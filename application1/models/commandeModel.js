const mongoose=require('mongoose')
const orderSchema=new mongoose.Schema({
    quantite:{type:Number},
    price:{type:Number},
    producte:{type:mongoose.Types.ObjectId,ref:"product"}
})
const commandeSchema=new mongoose.Schema({
    date:{type:String},
    etat:{type:String},
    lieuDeLivraison:{type:String},
    typeDeLivraison:{type:String},
    delivryPrice:{type:Number},
    order:[orderSchema],
    factureId:{type:mongoose.Schema.Types.ObjectId,ref:"facture",select:false},
    customerId:{type:mongoose.Schema.Types.ObjectId,ref:"customer"}
})
module.exports=mongoose.model("commande",commandeSchema)