import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../service/Api'

function Forgetpassword() {
  const [data,setData]=useState({email:""})
  const navigate=useNavigate()
  const unchangeHandler=(e)=>{
    setData({
      ...data,[e.target.name]:e.target.value
    })
  }
  const forget=async(e)=>{
    try {
      e.preventDefault()
      const respanse=await Api.foregt(data)
      console.log("forget",respanse)
      if(respanse){
        alert("mail envoyer")
      }
      else{
        alert("error d'envoyer de mail")
      }
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
       <div>
        <div className="container-fluid bg-secondary mb-5">
    <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight: 300}}>
      <h1 className="font-weight-semi-bold text-uppercase mb-3">Forget password</h1>
      <div className="d-inline-flex">
        <p className="m-0"><a href>Home</a></p>
        <p className="m-0 px-2">-</p>
        <p className="m-0">Login</p>
      </div>
    </div>
  </div>
        <div className="container-fluid pt-5">
    <div className="row px-xl-5">
      <div className="col-lg-12 mb-5">
        <div className="contact-form">
          <div id="success" />
          <form onSubmit={forget}>
            <div className="control-group">
              <input type="email" className="form-control" name="email" id="name" placeholder="Your email" required="required" data-validation-required-message="Please enter your email" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div>
              <button className="btn btn-primary py-2 px-4" type="submit" id="sendMessageButton">Send
                mail</button>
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

export default Forgetpassword
