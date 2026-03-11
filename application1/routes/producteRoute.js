const express=require('express')
const validateAttribut=require('../midelwarres/validateAttribute')
const { createProducte,getAllProduct,getById,updateProduct,deletProduct,getProductByProvider} = require("../controllers/productecontroller")
const upload = require('../midelwarres/upload')
const router=express.Router()
router.post('/add',upload.single("image"),createProducte)
router.get('/getall',getAllProduct)
router.get('/getbyid/:id',getById)
router.patch('/update/:id',upload.single("image"),updateProduct)
router.delete('/delete/:id',deletProduct)
router.get("/provider/:providerId", getProductByProvider);
module.exports=router

