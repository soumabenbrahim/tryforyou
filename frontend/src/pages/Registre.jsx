import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../service/Api'
import axios from 'axios'

function Registre() {
  const [customer,setCustomer]=useState({
    fullname:"",
    email:"",
    password:"",
    phone:"",
    cin:"",
    city:"",
    adress:"",
    picture:null
  })
  const navigate =useNavigate()
  const unchangeHandler=(e)=>{
    const { name , value , files}=e.target // recupere le donner
    if(name==="picture"){
      setCustomer({...customer,[name]:files[0]})
    }
    else{
      setCustomer({...customer,[name]:value})
    }
  }
  const registre=async(e)=>{
    
    try {
      e.preventDefault()
      const formData = new FormData()// pour envoyer de donner de type form data
      formData.append("fullname", customer.fullname)//ajouter de donner
      formData.append("email", customer.email)
      formData.append("password", customer.password)
      formData.append("number",customer.phone)
      formData.append("cin",customer.cin)
      formData.append("city",customer.city)
      formData.append("adress",customer.adress)
      formData.append("picture", customer.picture)
      const respanse = await Api.registre(formData)
      
      console.log("creation valide",respanse.data.data)
      navigate("/Login")
    } catch (error) {
      console.log("creation invalide",error)
    }
  }
  return (
    <div>
       <div>
        <div className="container-fluid bg-secondary mb-5">
    <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight: 300}}>
      <h1 className="font-weight-semi-bold text-uppercase mb-3">Our Registre</h1>
      <div className="d-inline-flex">
        <p className="m-0"><a href>Home</a></p>
        <p className="m-0 px-2">-</p>
        <p className="m-0">Registre</p>
      </div>
    </div>
  </div>
        <div className="container-fluid pt-5">
    <div className="row px-xl-5">
      <div className="col-lg-12 mb-5">
        <div className="contact-form">
          <div id="success" />
          <form onSubmit={registre}>
            <div className="control-group">
              <input type="text" name='fullname' className="form-control" id="name" placeholder="Your Name" required="required" data-validation-required-message="Please enter your name" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="email" name = "email" className="form-control" id="email" placeholder="Your Email" required="required" data-validation-required-message="Please enter your email" onChange={unchangeHandler}/>
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="password" name='password' className="form-control" id="password" placeholder="password" required="required" data-validation-required-message="Please enter your password" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="number" name='phone' className="form-control" id="number" placeholder="number" required="required" data-validation-required-message="Please enter your number" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="text" name='cin' className="form-control" id="cin" placeholder="cin" required="required" data-validation-required-message="Please enter your cin" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="text" name='city' className="form-control" id="city" placeholder="city" required="required" data-validation-required-message="Please enter your city" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="text" name='adress' className="form-control" id="adress" placeholder="adress" required="required" data-validation-required-message="Please enter your adress" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="file" name='picture' className="form-control" id="picture" placeholder="picture" required="required" data-validation-required-message="Please enter your picture" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div>
              <button className="btn btn-primary py-2 px-4" type="submit" id="sendMessageButton">Send
                Message</button>
            </div>
          </form>
        </div> 
      </div>
    </div>
  </div>
    </div>
    </div>
  )
}

export default Registre
