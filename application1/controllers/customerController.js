const customer=require("../models/customerModel")
const {randomBytes}=require ("crypto")
const sendEmail = require("../utils/sendEmail")
const generatedCode=randomBytes(6).toString("hex")
const createCustomer=async(req,res)=>{
    try{
        if(req.file){
            req.body.picture=req.file.filename
        }
        const {adress,city,cin}=req.body
        const newCustomer=new customer({...req.body,code:generatedCode})
        const savedCustomer=await newCustomer.save()
        res.status(201).json({message:'customer created',success:true,data:newCustomer})
        const subject="mail de confirmation"
        const htmlmessage= `<!DOCTYPE html>
                              <html lang="en">
                              <head>
                                  <meta charset="UTF-8">
                                  <meta http-equiv="X-UA-Compatible" content="IE=edge">
                                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                  <title>Email de Confirmation</title>
                                  <style>
                                      body {
                                          font-family: Arial, sans-serif;
                                          background-color: #F4F4F4;
                                          margin: 0;
                                          padding: 0;
                                      }
                                      .container {
                                          width: 100%;
                                          max-width: 600px;
                                          margin: 0 auto;
                                          background-color: #FFFFFF;
                                          padding: 20px;
                                          border-radius: 8px;
                                          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
                                      }
                                      h1 {
                                          color: #333333;
                                          font-size: 24px;
                                          margin-bottom: 20px;
                                      }
                                      p {
                                          font-size: 16px;
                                          color: #555555;
                                      }
                                      .button {
                                          display: inline-block;
                                          padding: 12px 25px;
                                          background-color: #0AACC3;
                                          color: white;
                                          text-decoration: none;
                                          border-radius: 5px;
                                          margin-top: 20px;
                                          text-align: center;
                                          font-weight: bold;
                                      }
                                      .button:hover {
                                          background-color: #63B6D4;
                                      }
                                      footer {
                                          margin-top: 40px;
                                          font-size: 12px;
                                          color: #888888;
                                          text-align: center;
                                      }
                                  </style>
                              </head>
                              <body>
                                  <div class="container">
                                      <h1>Bonjour ${savedCustomer.fullname},</h1>
                                      <p>Merci d'avoir créé un compte avec nous. Pour activer votre compte, veuillez cliquer sur le bouton ci-dessous :</p>
                                      <a href="http://localhost:3000/user/verify/${savedCustomer.code}" class="button">Vérifier mon compte</a>
                                      <footer>
                                          <p>Si vous n'avez pas créé ce compte, ignorez simplement cet email.</p>
                                      </footer>
                                  </div>
                              </body>
                              </html>`
        const emailsend=await sendEmail(savedCustomer.email,subject,htmlmessage)
        if(emailsend){
            return res.status(200).json({success:true,message:"email envoyer"})
        }
        else{
            return res.status(500).json({success:false,message:"message non envoyer"})
        }
    }
    catch(err){
        res.status(500).json({message:'customer not created', success:false,error:err.message})
    }

}
const getAllCustomer = async(req,res)=>{
    try{
        const customers =await customer.find()
        res.status(200).json({success:true,data:customers})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
}
const getCustomerById=async(req,res)=>{
    try{
        const Customer= await customer.findById(req.params.id)
        if(!Customer){
            res.status(404).json({message:"customer non trover"})
        }
        res.status(200).json({message:"customer trouver",success:true,data:Customer})
    }
    catch(err){
        res.status(500).json({success:false,error:err.message})
    }
   
}
const deletCustomer=async(req,res)=>{
    try{
        const deleted=await customer.findByIdAndDelete(req.params.id)
        if(!deleted)
            return res.status(404).json({success:false,message:"id non trouver"})
        return res.status(200).json({success:true,message:"customer supprimer"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}
const updateCustomer=async(req,res)=>{
    try{
    const Customer=await customer.findById(req.params.id)
        if(!Customer){
            return res.status(404).json({success:false,message:"customer not found",data:null})
        }
        if(req.file){
            req.body.picture=req.file.filename
        }
        else{
            req.body.picture=Customer.picture
        }  
        const update=await customer.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'customer introuvable',success:false})
    }
    return res.status(200).json({success:true,data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createCustomer,getAllCustomer,getCustomerById,updateCustomer,deletCustomer}