import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../service/Api";

function UpdateProfilUser() {
    const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone:"",
    cin:"",
    adress:"",
    image:"",
    password: "",
    newpassword: "",
  });
  const navigate=useNavigate()
  const unchangeHandler=(e)=>{
    const {name,value,files}=e.target
    if(name==="image"){
        setFormData({...formData,[name]:files[0]})
    }
    else{
        setFormData({...formData,[name]:value})
    }
  }
  const [userId,setUserId]=useState(null)
  useEffect(()=>{
    const storgeUser=localStorage.getItem("user")
    if(storgeUser){
        const user=JSON.parse(storgeUser)
        setUserId(user._id)
        setFormData((prev)=>({
            ...prev,
            fullname:user.fullname,
            email:user.email,
            image:user.picture,
            cin:user.cin,
            adress:user.adress,
            phone:user.phone,
        }))
    }
  },[])
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e, type) => {
    e.preventDefault();
    if (type === "profile") {
      const data=new FormData()
      data.append("fullname", formData.fullname)//ajouter de donner
            data.append("email", formData.email)
            data.append("number",formData.phone)
            data.append("cin",formData.cin)
            data.append("adress",formData.adress)
            data.append("picture", formData.picture)
            const respanse = await Api.updateprofiluser(userId,data)
            console.log("creation valide",respanse.data.data)

      } else if (type === "password") {
       const respanse=await Api.updatePassword(userId,{
        password:formData.password,
        newpassword:formData.newpassword
       })
       console.log("modifaction en succes")
    }
  };
  return (
    <div>
      {/* Page Header Start */}
      <div className="container-fluid bg-secondary mb-5">
        <div
          className="d-flex flex-column align-items-center justify-content-center"
          style={{ minHeight: 300 }}
        >
          <h1 className="font-weight-semi-bold text-uppercase mb-3">
            Mon Profil
          </h1>
          <div className="d-inline-flex">
            <p className="m-0">
              <a href="/">Home</a>
            </p>
            <p className="m-0 px-2">-</p>
            <p className="m-0">Profile</p>
          </div>
        </div>
      </div>
      {/* Page Header End */}
      {/* Tabs Start */}
      <div className="container-fluid pt-5">
        <div className="row px-xl-5 justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="card border-0 shadow p-4">
              {/* Onglets */}
              <ul className="nav nav-tabs mb-4" id="profileTabs" role="tablist">
                <li className="nav-item">
                  <a
                    className="nav-link active"
                    id="profile-tab"
                    data-toggle="tab"
                    href="#profile"
                    role="tab"
                    aria-controls="profile"
                    aria-selected="true"
                  >
                    <i className="fas fa-user mr-2"></i> Profil
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link"
                    id="password-tab"
                    data-toggle="tab"
                    href="#password"
                    role="tab"
                    aria-controls="password"
                    aria-selected="false"
                  >
                    <i className="fas fa-lock mr-2"></i> Mot de passe
                  </a>
                </li>
              </ul>
              {/* Contenu des onglets */}
              <div className="tab-content" id="profileTabsContent">
                {/* Profil */}
                <div
                  className="tab-pane fade show active"
                  id="profile"
                  role="tabpanel"
                  aria-labelledby="profile-tab"
                >
                  <form onSubmit={(e) => handleSubmit(e, "profile")}>
                    <div className="form-group">
                      <label htmlFor="fullname">Nom complet</label>
                      <input
                        type="text"
                        id="fullname"
                        name="fullname"
                        className="form-control"
                        placeholder="Votre nom complet"
                        value={formData.fullname}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Adresse Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        placeholder="exemple@email.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">number of the phone</label>
                      <input
                        type="number"
                        id="phone"
                        name="phone"
                        className="form-control"
                        placeholder="12354678"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="cin">cin</label>
                      <input
                        type="text"
                        id="cin"
                        name="cin"
                        className="form-control"
                        placeholder="cin"
                        value={formData.cin}
                        onChange={handleChange}
                      />
                    </div>
                     <div className="form-group">
                      <label htmlFor="adress">adress</label>
                      <input
                        type="text"
                        id="adress"
                        name="adress"
                        className="form-control"
                        placeholder="adress"
                        value={formData.adress}
                        onChange={handleChange}
                      />
                    </div>
                     <div className="form-group">
                      <label htmlFor="image">image</label>
                      <input
                        type="file"
                        id="image"
                        name="picture"
                        className="form-control"
                        
                        onChange={handleChange}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">
                      <i className="fas fa-save mr-2" />
                      Sauvegarder
                    </button>
                  </form>
                </div>
                {/* Mot de passe */}
                <div
                  className="tab-pane fade"
                  id="password"
                  role="tabpanel"
                  aria-labelledby="password-tab"
                >
                  <form onSubmit={(e) => handleSubmit(e, "password")}>
                    <div className="form-group">
                      <label htmlFor="password">Mot de passe actuel</label>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        className="form-control"
                        placeholder="••••••"
                        value={formData.password}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="newpassword">Nouveau mot de passe</label>
                      <input
                        type="password"
                        id="newpassword"
                        name="newpassword"
                        className="form-control"
                        placeholder="••••••"
                        value={formData.newpassword}
                        onChange={handleChange}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">
                      <i className="fas fa-key mr-2" />
                      Mettre à jour
                    </button>
                  </form>
                </div>
              </div>
              {/* Fin contenu tabs */}
            </div>
          </div>
        </div>
      </div>
      {/* Tabs End */}
    </div>
  );
}

export default UpdateProfilUser
