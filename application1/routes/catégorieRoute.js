const express = require('express')
const { createcatégorie, getAllCatégorie ,getcatégorieById,deletCatégorie,updateCtégorie} = require('../controllers/catégorieController')
const router=express.Router()
router.post('/add',createcatégorie)
router.get('/getall',getAllCatégorie)
router.get('/getbyid/:id',getcatégorieById)
router.delete('/delet/:id',deletCatégorie)
router.put('/update/:id',updateCtégorie)
module.exports=router
