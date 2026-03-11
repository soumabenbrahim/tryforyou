const provider=require("../models/providerModel")
const sendEmail = require("../utils/sendEmail")
const {randomBytes}=require ("crypto")
const generatedCode=randomBytes(6).toString("hex")

const createprovider=async(req,res)=>{
    try{
        if(req.file){
            req.body.picture=req.file.filename
        }
        const {matricule,company,service}=req.body
        const newProvider=new provider({...req.body,code:generatedCode})
        const savedProvider = await newProvider.save()
        res.status(201).json({message:'provider created',success:true,data:newProvider})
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
                                      <h1>Bonjour ${savedProvider.fullname},</h1>
                                      <p>Merci d'avoir créé un compte avec nous. Pour activer votre compte, veuillez cliquer sur le bouton ci-dessous :</p>
                                      <a href="http://localhost:3000/user/verify/${savedProvider.code}" class="button">Vérifier mon compte</a>
                                      <footer>
                                          <p>Si vous n'avez pas créé ce compte, ignorez simplement cet email.</p>
                                      </footer>
                                  </div>
                              </body>
                              </html>`
        const emailSend=await sendEmail(savedProvider.email,subject,htmlmessage)
        if(emailSend){
            return res.status(200).json({success:true,message:"email envoyer"})
        }
        else{
            return res.status(500).json({success:false,message:"email non envoyer"})
        }
    }
    catch(err){
        res.status(500).json({message:'provider not created', success:false,error:err.message})
    }

}
const getAllProvider = async(req,res)=>{
    try{
        const provide =await provider.find()
        res.status(200).json({success:true,data:provide})
    }
    catch(error){
        res.status(500).json({success:false,error:error.message})
    }
}
const getProviderById=async(req,res)=>{
    try{
        const provide= await provider.findById(req.params.id)
        if(!provide){
            res.status(404).json({message:"provider non trover"})
        }
        res.status(200).json({message:"provider trouver",success:true,data:provide})
    }
    catch(err){
        res.status(500).json({success:false,error:err.message})
    }
   
}
const deletProvider=async(req,res)=>{
    try{
        const deleted=await provider.findByIdAndDelete(req.params.id)
        if(!deleted)
            return res.status(404).json({success:false,message:"id non trouver"})
        return res.status(200).json({success:true,message:"provider supprimer"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}
const updateProvider=async(req,res)=>{
    try{
        const update=await provider.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!update){
        return res.status(404).json({message:'provider introuvable',success:false})
    }
    return res.status(200).json({success:true,data:update})
    }
    catch(error){
        return res.status(500).json({success:false,message:error.message})
    }
    
}
module.exports={createprovider,getAllProvider,getProviderById,deletProvider,updateProvider}
