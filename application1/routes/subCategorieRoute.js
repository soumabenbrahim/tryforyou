const express = require('express')
const {createSubCategorie,getAllSubCategorie,getSubCategorie,deletsubCategorie,updateSubCtegorie}=require('../controllers/subCategorieController')
const router=express.Router()
router.post('/add',createSubCategorie)
router.get('/getall',getAllSubCategorie)
router.get('/getbyid/:id',getSubCategorie)
router.delete('/delet/:id',deletsubCategorie)
router.put('/update/:id',updateSubCtegorie)
module.exports=router