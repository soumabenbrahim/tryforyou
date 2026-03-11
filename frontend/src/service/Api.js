import AxiosContext from "./AxiosContext";
const getCategorie=()=>{
    return AxiosContext.get("/categorie/getall")
}
const getProducte=()=>{
    return AxiosContext.get("/product/getall")
}
const getDetails=(id)=>{
    return AxiosContext.get(`/product/getbyid/${id}`)
}
const getShop=(id)=>{
    return AxiosContext.get(`/subCategorie/getbyid/${id}`)
}
const login=(data)=>{
    return AxiosContext.post("/user/login",data)
}
const registre = (formData) => {
  return AxiosContext.post("/customer/add", formData, {
    headers: { "Content-Type": "multipart/form-data" } // les donnes en form data
  })
}
const foregt=(data)=>{
    return AxiosContext.post("/user/forgetpassword",data)
}
const reset=(password,token)=>{
    return AxiosContext.post(`/user/resetpassword/${token}`,password)
}
const updateprofiluser=(id,data)=>{
    return AxiosContext.patch(`/customer/update/${id}`,data,{
        headers: { "Content-Type": "multipart/form-data" }
    })
}
const updatePassword=(id,passwords)=>{
    return AxiosContext.put(`/user/modifier/${id}`,{
        password:passwords.password,
        newpassword:passwords.password
    })
}
const addCommande=(data)=>{
    return AxiosContext.post("/commande/add", data)
}

export default {getCategorie,getProducte,getDetails,getShop,login,registre,foregt,reset,updateprofiluser,updatePassword,addCommande}