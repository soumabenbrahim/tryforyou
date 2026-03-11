const express = require('express')
const {createOnlineOrder,getAllOnlineOrder,getOrderById,updateOnlineOrder,deletOnlineOrder}=require('../controllers/onlineOrderController')
const router=express.Router()
router.post('/add',createOnlineOrder)
router.get('/getall',getAllOnlineOrder)
router.get('/getbyid/:id',getOrderById)
router.put('/update/:id',updateOnlineOrder)
router.delete('/delet/:id',deletOnlineOrder)
module.exports=router

