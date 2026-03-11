import AxiosContext from "./AxiosContext";
const login =(data)=>{
    return AxiosContext.post("/user/login",data)
}
const registreP=(data)=>{
    return AxiosContext.post("/provider/add",data,{
        headers: { "Content-Type": "multipart/form-data" }
    })
}
const resetPassword=(token,password)=>{
    return AxiosContext.post(`/user/resetpassword/${token}`,password)
}
const forgetPassword=(data)=>{
    return AxiosContext.post("/user/forgetpassword",data)
}
const getproducte=(providerId)=>{
    return AxiosContext.get(`product/provider/${providerId}`)
}
export default{login,registreP,resetPassword,forgetPassword,getproducte}