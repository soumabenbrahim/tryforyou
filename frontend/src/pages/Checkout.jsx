import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Api from '../service/Api'
import { clearCart } from '../redux/CartSlice'
import { useNavigate } from 'react-router-dom'

function Checkout() {
  const [form,setForm]=useState({email:"" , phone:"" , fullname:"" , adress:"" , typeLivraison:"adomicile" })
  const dispatch=useDispatch()
  const data=useSelector((state)=>state.cart.items)
  const subTotal = useSelector((state)=>state.cart.totalPrice)
  const user=localStorage.getItem("user")
  const userData=JSON.parse(user)
  const isAuthenticated = useSelector((state)=>state.auth.isAuthenticated)
  const navigate=useNavigate()
  const delivriePrices={
    adomicile:8,
    boutique:0,
    pointDeVente:5
  }
  const[delivreprice,setDelivreprice]=useState(delivriePrices.adomicile)
  useEffect(()=>{
    if(userData){
      setForm({email:userData.email , phone:userData.phone , 
        fullname:userData.fullname , adress:userData.adress,
        typeLivraison:"adomicile",lieuLivraison:userData.adress
      })
    }
  },[userData])
  const unchangeHandler=(e)=>{
    setForm({
    ...form,[e.target.name]:e.target.value
  })
  if(e.target.name==="typeLivraison"){
    setDelivreprice(delivriePrices[e.target.value])
  }
}
const addCommande=async(e)=>{
  e.preventDefault()
  if(!isAuthenticated){
    alert("connecter ou cree un compte")
    return
  }
  try {
    const orderData=data.map(item=>({
      product:item.id ,
      quantite:item.quantite,
      price:item.price
    })

  )
  const commandeData={
    date:new Date().toISOString(),
    etat:"en atente",
    lieuLivraison:form.lieuLivraison ,
    typeLivraison:form.typeLivraison,
    deliveryPrice:delivreprice,
    priceTotal:subTotal+delivreprice ,
    order:orderData,
    customer:userData._id
  }
  const res=await Api.addCommande(commandeData)
  if(res){
    alert("commande cree avec succe")
    dispatch(clearCart())
    navigate("/")
  }
  else{
    alert("error l'or de la creation de commande")
  }
  } catch (error) {
    console.log("error",error)
  }
}

  return (
   <div>
  {/* Page Header Start */}
  <div className="container-fluid bg-secondary mb-5">
    <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight: 300}}>
      <h1 className="font-weight-semi-bold text-uppercase mb-3">Checkout</h1>
      <div className="d-inline-flex">
        <p className="m-0"><a href>Home</a></p>
        <p className="m-0 px-2">-</p>
        <p className="m-0">Checkout</p>
      </div>
    </div>
  </div>
  {/* Page Header End */}
  {/* Checkout Start */}
  <div className="container-fluid pt-5">
    <form onSubmit={addCommande}>
      <div className="row px-xl-5">
      <div className="col-lg-8">
        <div className="mb-4">
          <h4 className="font-weight-semi-bold mb-4">Billing Address</h4>
          <div className="row">
            <div className="col-md-6 form-group">
              <label>First Name</label>
              <input className="form-control" type="text" placeholder="John" name='fullname' value={form.fullname} onChange={unchangeHandler}/>
            </div>
            <div className="col-md-6 form-group">
              <label>E-mail</label>
              <input className="form-control" type="email" placeholder="example@email.com" name='email' value={form.email} onChange={unchangeHandler}/>
            </div>
            <div className="col-md-6 form-group">
              <label>Mobile No</label>
              <input className="form-control" type="tel" placeholder="23 456 789" name='phone' value={form.phone} onChange={unchangeHandler} />
            </div>
            <div className="col-md-6 form-group">
              <label>Address Line 1</label>
              <input className="form-control" type="text" placeholder="123 Street" name='adress' value={form.adress} onChange={unchangeHandler}/>
            </div>
            <div className="col-md-6 form-group">
                    <label>Type de Livraison</label>
                    <select className="form-control" name='typeLivraison' value={form.typeLivraison} onChange={unchangeHandler}>
                      <option value="adomicile">À domicile </option>
                      <option value="boutique">Boutique</option>
                      <option value="pointDeVente">Point de vente </option>
                    </select>
                  </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4">
        <div className="card border-secondary mb-5">
          <div className="card-header bg-secondary border-0">
            <h4 className="font-weight-semi-bold m-0">Order Total</h4>
          </div>
          <div className="card-body">
            <h5 className="font-weight-medium mb-3">Products</h5>
            {data.map((i)=>
            <div className="d-flex justify-content-between" key={i._id}>
              <p>{i.description}</p>
              <p>${i.price}</p>
            </div>
            )}
            
            
            <hr className="mt-0" />
            <div className="d-flex justify-content-between mb-3 pt-1">
              <h6 className="font-weight-medium">Subtotal</h6>
              <h6 className="font-weight-medium">${subTotal}</h6>
            </div>
            <div className="d-flex justify-content-between">
              <h6 className="font-weight-medium">Shipping({form.typeLivraison})</h6>
              <h6 className="font-weight-medium">${delivreprice}</h6>
            </div>
          </div>
          <div className="card-footer border-secondary bg-transparent">
            <div className="d-flex justify-content-between mt-2">
              <h5 className="font-weight-bold">Total</h5>
              <h5 className="font-weight-bold">${subTotal + delivreprice}</h5>
            </div>
          </div>
        </div>
        <div className="card border-secondary mb-5">
          <div className="card-footer border-secondary bg-transparent">
            <button className="btn btn-lg btn-block btn-primary font-weight-bold my-3 py-3" type='submit'>Place Order</button>
          </div>
        </div>
      </div>
    </div>
    </form>
    
  </div>
  {/* Checkout End */}
</div>

  )
}

export default Checkout
