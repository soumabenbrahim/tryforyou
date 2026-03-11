const bcrypt=require('bcrypt')
const User=require("../models/userModel")
const jwt=require('jsonwebtoken')
const sendEmail = require('../utils/sendEmail')
const userModel = require('../models/userModel')
const {join}=require('path')
const generaiteAccessToken=(user)=>{
    return jwt.sign({id:user._id},process.env.accesskey,{expiresIn:"2h"})
}
const generaiteRefrechToken=(user)=>{
    return jwt.sign({id:user._id},process.env.refrechkey,{expiresIn:"48h"})
}

const register=async (req,res)=>{
    try {
        const {name,email,password}=req.body
        // verifier si l'utilisateur exicte deja 
        const existeUser =await User.findOne({email})
        if(existeUser){
            return res.status(400).json({message:'email existe'})
        }
        // hache le motpasse
        const passwordHache = await bcrypt.hash(password,10)
        const user=new User({name,email,password:passwordHache})
        await user.save()
        res.status(201).json({message:'utilisateur ajouter',user})
    }
    catch(error){
        res.status(500).json({message:'error lor de lajout',error})
        }
}
let refrechtokens=[]
const login=async(req,res)=>{
    try{
    const {email,password}=req.body // envoyer req
    const verifierUser=await User.findOne({email})
    if(!verifierUser){
        return res.status(400).json({message:'email not existe'})
    }
    const pass=await bcrypt.compare(password,verifierUser.password)
    if(!pass){
        return res.status(400).json({message:'rong password'})
    }
    const accessToken=generaiteAccessToken(verifierUser)
    const refrechToken=generaiteRefrechToken(verifierUser)
    refrechtokens.push(refrechToken)
    return res.status(200).json({message:'login successful',success:true,data:verifierUser,accessToken,refrechToken})
    }
    catch(err){
        res.status(500).json({message:'login failed',success:false,error:err.message})
    }
}
const logOut=async(req,res)=>{
    try{
        const {refrechToken}=req.body
        if(!refrechToken){
            return res.status(400).json({message:'no token profided'})
        }
        refrechtokens=refrechtokens.filter(token=>token!==refrechToken)
        return res.status(200).json({message:'log out succeful',success:true})
    }
    catch(error){
        return res.status(500).json({message:error.message})
    }
}
const getProfil=async(req,res)=>{
    try{
        const userId=req.params._id
        const user=await User.findById(userId).select("-password")
        return res.status(200).json({message:'profil affiche',data:user,success:true})
    }
    catch(error){
        return res.status(500).json({message:error.message,success:false})
    }
    
    

}
const updateUserProfil=async(req,res)=>{
    try {
    const userId=req.params.id
    const {fullname,email,password,phone}=req.body
    const updateddata={fullname,email,password,phone}
    if(req.file)
    {
        updateddata.image=`/uplods/${req.file.filename}`
    }
    //si motpasse pricente en le hash
    if(password){
        updateddata.password=await bcrypt.hash(password,10)
    }
    const updatedUser=await User.findByIdAndUpdate(userId,updateddata,{new:true}).select("-password")
    if(!updatedUser){
        return res.status(404).json({success:false,message:"user not fonded"})
    }
    return res.status(200).json({success:true,message:"profil updated",data:updatedUser})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
    
    
}
const forgetPassword=async(req,res)=>{
try {
    const {email}=req.body
    const user=await User.findOne({email})
    if(!user){
    return res.status(400).json({success:false,message:"email inexicte"})
    }
    const token=jwt.sign({id:User._id},process.env.accesskey,{expiresIn:"30m"})
    user.resettoken=token 
    await user.save()
    
    const resetlink=`http://localhost:3001/resetpassword/${token}`
    const subject="Reset password"
    const htmlmessage=`<h2>Hello ${user.fullname}</h2>
    <p>please use this link to reset </p>
    <a href =${resetlink}>${resetlink}</a>`
    const emailsend=await sendEmail(user.email,subject,htmlmessage)
    if(emailsend){
        return res.status(200).json({success:true,message:"reset email send successfuli"})
    }
    else {
        return res.status(500).json({message:"failed to send email " })
    }
    

} catch (error) {
    return res.status(500).json({message:error.message})
}
}
const resetpassword=async(req,res)=>{
    const {token}=req.params
    const{password}=req.body
    try {
        if(!token){
            return res.status(400).json({success:false,message:"token is missed"})
        }
        const verifierToken =await jwt.verify(req.params.token,process.env.accesskey,async(error)=>{
            if(error){
                res.status(400).json({success:false,message:"can not verify token",data:null})
            }
            
        })
        const userData=await User.findOne({resettoken:token})
        if(!userData){
            return res.status(400).json({message:"user not found",success:false})
        }
        const passwordHache = await bcrypt.hash(password,10)
        userData.password=passwordHache
        userData.token=undefined
        userData.save()
        res.status(200).json({message:"you are able to change your password"})
    } catch (error) {
        res.status(400).json({message:"you are unable to change password"+ error})
    }
}
const verify=async(req,res)=>{
    try {
        const userData=await User.findOne({code:req.params.code})
        if(!userData){
            return res.sendFile(join(__dirname+"../../template/error.html"))
        }
        await User.updateOne({
            _id:userData._id
        },{
            $unset:{code:""},
            $set:{verifier:true}
        })
        return res.sendFile(join(__dirname+"../../template/succuss.html"))
    } catch (error) {
         return res.sendFile(join(__dirname+"../../template/error.html"))
    }
}
const updatePassword= async(req,res)=>{
    try {
        const {password,newpassword}=req.body
        const user=await User.findById(req.params.id)
        if(!user){
            return res.status(404).json({success:false,message:"user introvable"})
        }
        const compare=await bcrypt.compare(password,user.password)
        if(!compare){
            return res.status(404).json({success:false,message:"l'ancien mot passe est incorrect"})
        }
        user.password=await bcrypt.hash(newpassword,10)
        await user.save()
        res.status(200).json({success:true,message:"mot de passe mis à jour avec succes "})
    } catch (error) {
        res.status(500).json({success:false,message:error})
    }
}
module.exports={register,login,logOut,getProfil,updateUserProfil,forgetPassword,resetpassword,verify,updatePassword}

