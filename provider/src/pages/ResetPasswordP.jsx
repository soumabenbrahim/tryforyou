import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Api from '../service/Api'

function ResetPasswordP() {
const {token}=useParams()
const [password,setPassword]=useState("")
const [newpassword,setNewpassword]=useState("")
const navigate=useNavigate()
const reset=async(e)=>{
  try {
    e.preventDefault()
    if(password!==newpassword){
      alert("le mot passe ne sont pas coresspondant")
    }
    const respanse=await Api.resetPassword(token,{password})
    if(respanse){
      alert("mot passe est change en succe")
     navigate("/signin")
    }
    else{
      alert("le mot passe n'est pas change")
    }
  } catch (error) {
    console.log(error)
  }
}
  return (
 <div>
  <div className="wrapper">
    <section className="login-content">
      <div className="container">
        <div className="row align-items-center justify-content-center height-self-center">
          <div className="col-lg-8">
            <div className="card auth-card">
              <div className="card-body p-0">
                <div className="d-flex align-items-center auth-content">
                  <div className="col-lg-6 bg-primary content-left">
                    <div className="p-3">
                      <img src="../assets/images/user/1.png" className="rounded avatar-80 mb-3" alt />
                      <h2 className="mb-2 text-white">Hi ! Ruben Dokidis</h2>
                      <p>Enter your password to access the admin.</p>
                      <form onSubmit={reset}>
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="password" placeholder=" " name='password'onChange={(e)=>setPassword(e.target.value)} />
                              <label>Password</label>
                            </div>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="password" placeholder=" " name='newpassword' onChange={(e)=>setNewpassword(e.target.value)} />
                              <label>New Password</label>
                            </div>
                          </div>
                        </div>
                        <button type="submit" className="btn btn-white">Login</button>
                      </form>
                    </div>
                  </div>
                  <div className="col-lg-6 content-right">
                    <img src="../assets/images/login/01.png" className="img-fluid image-right" alt />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</div>


  )
}

export default ResetPasswordP
