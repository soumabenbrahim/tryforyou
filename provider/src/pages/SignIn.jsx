import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Api from '../service/Api'
function SignIn() {
  const [data,setDAta]=useState({email:"",password:""})
  const navigate=useNavigate()
  const unchangeHandler=(e)=>{
    setDAta({
      ...data,[e.target.name]:e.target.value
    })
  }
  const signin=async(e)=>{
    try {
      e.preventDefault()
      const respanse=await Api.login(data)
      console.log("data",respanse.data.data)
      const user=respanse.data.data
      const role=user?.role
      if(role==="provider"){
        localStorage.setItem("user",JSON.stringify(user))
        navigate("/")
      }
    } catch (error) {
      console.log("login immpossible",error)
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
                      <h2 className="mb-2 text-white">Sign In</h2>
                      <p>Login to stay connected.</p>
                      <form onSubmit={signin}>
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="email" placeholder=" " name='email'onChange={unchangeHandler} />
                              <label>Email</label>
                            </div>
                          </div>
                          <div className="col-lg-12">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="password" placeholder=" " name='password' onChange={unchangeHandler} />
                              <label>Password</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="custom-control custom-checkbox mb-3">
                              <input type="checkbox" className="custom-control-input" id="customCheck1" />
                              <label className="custom-control-label control-label-1 text-white" htmlFor="customCheck1">Remember Me</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <Link to={"/forgetpw"} href="auth-recoverpw.html" className="text-white float-right">Forgot Password?</Link>
                          </div>
                        </div>
                        <button type="submit" className="btn btn-white">Sign In</button>
                        <p className="mt-3">
                          Create an Account <a href="auth-sign-up.html" className="text-white text-underline">Sign Up</a>
                        </p>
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

export default SignIn
