import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import Api from '../service/Api'

function Resetpassword() {
  const {token}=useParams()
  const[password,setPassword]=useState("")
  const[newpassword,setNewpassword]=useState("")
  const reset=async(e)=>{
    try {
      e.preventDefault()
      if(password!==newpassword){
        alert("les mot passe ne sont pas coresspondant")
      }
      const respanse=await Api.reset({password},token)
      if(respanse){
        alert("mot passe est changer en succue")
      }
      else{
        alert("mot passe n'est pas changer")
      }
    } catch (error) {
      console.log("mot passe non changer",error)
    }
  }
  
  return (
    <div>
      <div>
       <div>
        <div className="container-fluid bg-secondary mb-5">
    <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight: 300}}>
      <h1 className="font-weight-semi-bold text-uppercase mb-3">Reset password</h1>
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
          <form onSubmit={reset}>
            <div className="control-group">
              <input type="password" name ="password"className="form-control" id="password" placeholder="Your password" required="required" data-validation-required-message="Please enter your name" onChange={(e)=>setPassword(e.target.value)} />
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="password" name="newpassword" className="form-control" id="newpassword" placeholder="Your newpassword" required="required" data-validation-required-message="Please enter your password" onChange={(e)=>setNewpassword(e.target.value)} />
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
    </div>
  )
}

export default Resetpassword
