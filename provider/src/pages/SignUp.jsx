import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../service/Api'

function SignUp() {
  const [provider,setProvider]=useState({
    fullname:"",
    email:"",
    password:"",
    phone:"",
    cin:"",
    city:"",
    adress:"",
    picture:null,
    matricule:"",
    company:"",
    service:""
  })
  const navigate=useNavigate()
  const unchangeHandler=(e)=>{
    const {name,value,files}=e.target
    if(name==="provider"){
      setProvider({...provider,[name]:files[0]})
    }
    else{
      setProvider({...provider,[name]:value})
    }
  }
  const registre=async(e)=>{
    try {
      e.preventDefault()
      const data=new FormData()
      data.append("fullname",provider.fullname)
      data.append("email",provider.email)
      data.append("password",provider.password)
      data.append("phone",provider.phone)
      data.append("cin",provider.cin)
      data.append("city",provider.city)
      data.append("adress",provider.adress)
      data.append("picture",provider.picture)
      data.append("matricule",provider.matricule)
      data.append("company",provider.company)
      data.append("service",provider.service)
      const respanse=await Api.registreP(data)
      console.log("creation de provider", respanse.data.data)
      navigate("/SignIn")
    } catch (error) {
      console.log("creation invalide",error)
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
                      <h2 className="mb-2 text-white">Sign Up</h2>
                      <p>Create your Webkit account.</p>
                      <form onSubmit={registre}>
                        <div className="row">
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="text" placeholder=" " name="fullname" onChange={unchangeHandler} />
                              <label>Full Name</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="email" placeholder=" " name='email' onChange={unchangeHandler} />
                              <label>Email</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="number" placeholder=" " name='phone' onChange={unchangeHandler} />
                              <label>Phone No.</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="password" placeholder=" " name='password' onChange={unchangeHandler} />
                              <label>Password</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="password" placeholder=" " name='password' onChange={unchangeHandler} />
                              <label>Confirm Password</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="text" placeholder=" " name='cin' onChange={unchangeHandler} />
                              <label>CIN</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="text" placeholder=" " name='city' onChange={unchangeHandler} />
                              <label>city</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="text" placeholder=" " name='adress' onChange={unchangeHandler} />
                              <label>Adress</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="file" placeholder=" " name='picture' onChange={unchangeHandler} />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="text" placeholder=" " name='matricule' onChange={unchangeHandler} />
                              <label>Matricule</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="text" placeholder=" " name='service' onChange={unchangeHandler} />
                              <label>Service</label>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="floating-label form-group">
                              <input className="floating-input form-control" type="text" placeholder=" " name='company' onChange={unchangeHandler} />
                              <label>Company</label>
                            </div>
                          </div>
                          <div className="col-lg-12">
                            <div className="custom-control custom-checkbox mb-3">
                              <input type="checkbox" className="custom-control-input" id="customCheck1" />
                              <label className="custom-control-label text-white" htmlFor="customCheck1">I agree with the terms of use</label>
                            </div>
                          </div>
                        </div>
                        <button type="submit" className="btn btn-white">Sign Up</button>
                        <p className="mt-3">
                          Already have an Account <a href="auth-sign-in.html" className="text-white text-underline">Sign In</a>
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

export default SignUp
