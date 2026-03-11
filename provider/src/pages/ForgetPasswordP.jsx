import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../service/Api'

function ForgetPasswordP() {
  const [data,setData]=useState({email:""})
  const navigate=useNavigate()
  const unchangeHandler=(e)=>{
    setData({
      ...data,[e.target.name]:e.target.value
    })
  }
  const forgetP=async(e)=>{
    try {
      e.preventDefault()
      const respanse =await Api.forgetPassword(data)
      console.log("forget",respanse)
      if(respanse){
        alert("mail envoyer")
      }
      else{
        alert("error d'envoyer d'eamil")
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
                      <h2 className="mb-2 text-white">Forget Password</h2>
                      <p>Enter your email address and we'll send you an email with instructions to reset your password.</p>
                      <form onSubmit={forgetP}>
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="email" placeholder=" " name='email' onChange={unchangeHandler} />
                              <label>Email</label>
                            </div>
                          </div>
                        </div>
                        <button type="submit" className="btn btn-white">send email</button>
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

export default ForgetPasswordP
