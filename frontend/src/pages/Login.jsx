import React, { useEffect, useState } from 'react'
import Api from '../service/Api'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, logout } from '../redux/AuthSlice' 


function Login() {
  const [data,setdata]=useState({email:"",password:""})
  const navigate=useNavigate()
  const dispatch = useDispatch()
  const isAuthenticated = useSelector((state)=>state.auth.isAuthenticated)
  const user = useSelector((state)=>state.auth.user)
  const unchangeHandler=(e)=>{
    setdata({
      ...data,[e.target.name]:e.target.value
      
    })
  }
  const log=async(e)=>{
    
        try {
          e.preventDefault()
          const respanse=await Api.login(data)
          console.log("data",respanse.data.data)
          const user=respanse.data.data
          const role=user?.role
          if(role==="customer"){
            alert("authentifier avec succe")

            const userData ={
              user:{
                adress:user.adress,
                cin:user.cin,
                email:user.email,
                fullname:user.fullname,
                phone:user.phone ,
                picture:user.picture
              },
              token:{
                accessToken:user.resettoken
              }  
            }
            dispatch(login(userData))
            localStorage.setItem("user",JSON.stringify(user))
            navigate("/")
          }
          else{
            alert("acce refuse verfifier vous information")
          }

        } catch (error) {
          console.log("login immpossible",error)
        }
      }

  return (
    <div>
        <div className="container-fluid bg-secondary mb-5">
    <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight: 300}}>
      <h1 className="font-weight-semi-bold text-uppercase mb-3">Our Login</h1>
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
          <form  onSubmit={log}>
            <div className="control-group">
              <input type="email" className="form-control" id="email"name="email" placeholder="your email" required="required" data-validation-required-message="Please enter your email" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <div className="control-group">
              <input type="password" className="form-control" id="password" name="password" placeholder="Your password" required="required" data-validation-required-message="Please enter your password" onChange={unchangeHandler} />
              <p className="help-block text-danger" />
            </div>
            <button >send</button>
          </form>
        </div>
      </div>
    </div>
  </div>
    </div>
  )
}

export default Login
