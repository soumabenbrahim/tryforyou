import React, { useEffect, useState } from 'react'
import Api from '../service/Api'

function Employer() {
    const [employer,setEmployer]=useState(null)
    const [producte,setProducte]=useState([])
    useEffect(()=>{
    const storgeUser=localStorage.getItem("user")
    if(storgeUser){
        const user=JSON.parse(storgeUser)
        setEmployer(user._id)
        afficheProducte(user._id)
    }
    
  },[])
  const afficheProducte=async(employer)=>{
    try {
        if(!employer){
            return 
        }
        const respanse=await Api.getproducte(employer)
        console.log("les productes",respanse.data.data)
        setProducte(respanse.data.data)

    } catch (error) {
        console.log(error)
    }
  }
  return (
   <div>
  
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-center justify-content-between breadcrumb-content">
                <h5>Your Projects</h5>
                <div className="d-flex align-items-center">                                
                  <div className="list-grid-toggle d-flex align-items-center mr-3">
                    <div data-toggle-extra="tab" data-target-extra="#grid" className="active">
                      <div className="grid-icon mr-3">
                        <svg width={20} height={20} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <rect x={3} y={3} width={7} height={7} /><rect x={14} y={3} width={7} height={7} /><rect x={14} y={14} width={7} height={7} /><rect x={3} y={14} width={7} height={7} />
                        </svg>
                      </div>
                    </div>
                    <div data-toggle-extra="tab" data-target-extra="#list">
                      <div className="grid-icon">
                        <svg width={20} height={20} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <line x1={21} y1={10} x2={3} y2={10} /><line x1={21} y1={6} x2={3} y2={6} /><line x1={21} y1={14} x2={3} y2={14} /><line x1={21} y1={18} x2={3} y2={18} />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="pl-3 border-left btn-new">
                    <a href="#" className="btn btn-primary" data-target="#new-user-modal" data-toggle="modal">New Producte</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="grid" className="item-content animate__animated animate__fadeIn active" data-toggle-extra="tab-content">
        <div className="row">
          {producte?.length>0 ?(
            producte.slice(0,8)?.map((i)=>(<div className="col-lg-4 col-md-6">
            <div className="card-transparent card-block card-stretch card-height">
              <div className="card-body text-center p-0">                            
                <div className="item">
                  <div className="odr-img">
                    <img src={`http://localhost:3000/${i?.image}`} className="img-fluid rounded-circle avatar-90 m-auto" alt={i?.description} />
                  </div>                        
                  <div className="odr-content rounded">                                          
                    <h4 className="mb-2">{i?.ref}</h4>
                    <p className="mb-3">{i?.description}</p>
                    <ul className="list-unstyled mb-3">
                      <li className="bg-secondary-light rounded-circle iq-card-icon-small mr-4"><i className="ri-mail-open-line m-0" /></li>
                      <li className="bg-primary-light rounded-circle iq-card-icon-small mr-4"><i className="ri-chat-3-line m-0" /></li>
                      <li className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></li>
                    </ul>                                    
                    <div className="pt-3 border-top">
                      <a href="#" className="btn btn-primary">Message</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>))):(<></>)}
          
         
        </div>
      </div>
      <div id="list" className="item-content animate__animated animate__fadeIn" data-toggle-extra="tab-content">
        <div className="table-responsive rounded bg-white mb-4">
          <table className="table mb-0 table-borderless tbl-server-info">
            <tbody>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/01.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Paityn Siphron</h5>
                  </div>
                </td>
                <td>paitynsiphron@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/02.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Kaylynn Press</h5>
                  </div>
                </td>
                <td>kaylynnpress@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/03.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Corey Press</h5>
                  </div>
                </td>
                <td>coreypress@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/04.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Zain Carder</h5>
                  </div>
                </td>
                <td>zaincarder@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/05.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Erin Donin</h5>
                  </div>
                </td>
                <td>erindonin@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/06.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Mira Herwitz</h5>
                  </div>
                </td>
                <td>miraherwitz@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/07.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Kaiya George</h5>
                  </div>
                </td>
                <td>kaiyageorge@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/08.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Lincoln George</h5>
                  </div>
                </td>
                <td>lincolngeorge@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="media align-items-center">
                    <img src="../assets/images/user/09.jpg" className="img-fluid rounded-circle avatar-40" alt="image" />
                    <h5 className="ml-3">Paityn Siphron</h5>
                  </div>
                </td>
                <td>paitynsiphron@gmail.com</td>
                <td>
                  <div className="media align-items-center">
                    <div className="bg-secondary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-mail-open-line m-0" /></div>
                    <div className="bg-primary-light rounded-circle iq-card-icon-small mr-3"><i className="ri-chat-3-line m-0" /></div>
                    <div className="bg-success-light rounded-circle iq-card-icon-small"><i className="ri-phone-line m-0" /></div>
                  </div>
                </td>
                <td>
                  <a href="#" className="btn btn-primary">Message</a>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <a href="#" className="text-body"><i className="las la-pen mr-3" /></a>
                    <a href="#" className="text-body"><i className="las la-trash-alt mr-0" /></a>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* Page end  */}
    </div>
  
  <div className="modal fade bd-example-modal-lg" role="dialog" aria-modal="true" id="new-user-modal">
    <div className="modal-dialog  modal-dialog-centered modal-lg" role="document">
      <div className="modal-content">
        <div className="modal-header d-block text-center pb-3 border-bttom">
          <h3 className="modal-title" id="exampleModalCenterTitle02">New User</h3>
        </div>
        <div className="modal-body">
          <div className="row">
            <div className="col-lg-6">
              <div className="form-group mb-3 custom-file-small">
                <label htmlFor="exampleInputText01" className="h5">Upload Profile Picture</label>
                <div className="custom-file">
                  <input type="file" className="custom-file-input" id="inputGroupFile02" />
                  <label className="custom-file-label" htmlFor="inputGroupFile02">Choose file</label>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <label htmlFor="exampleInputText2" className="h5">Full Name</label>
                <input type="text" className="form-control" id="exampleInputText2" placeholder="Enter your full name" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <label htmlFor="exampleInputText04" className="h5">Phone Number</label>
                <input type="text" className="form-control" id="exampleInputText04" placeholder="Enter phone number" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <label htmlFor="exampleInputText006" className="h5">Email</label>
                <input type="text" className="form-control" id="exampleInputText006" placeholder="Enter your Email" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <label htmlFor="exampleInputText2" className="h5">Type</label>
                <select name="type" className="selectpicker form-control" data-style="py-0">
                  <option>Type</option>
                  <option>Trainee</option>
                  <option>Employee</option>
                </select>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group mb-3">
                <label htmlFor="exampleInputText2" className="h5">Role</label>
                <select name="type" className="selectpicker form-control" data-style="py-0">
                  <option>Role</option>
                  <option>Designer</option>
                  <option>Developer</option>
                  <option>Manager</option>
                  <option>BDE</option>
                  <option>SEO</option>
                </select>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="d-flex flex-wrap align-items-ceter justify-content-center mt-2">
                <div className="btn btn-primary mr-3" data-dismiss="modal">Save</div>
                <div className="btn btn-primary" data-dismiss="modal">Cancel</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default Employer
