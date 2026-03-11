import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Api from '../service/Api'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/CartSlice'

function Shop() {
  const {id}=useParams()
  const [producte,setProducte]=useState([])
  const dispatch=useDispatch()

  const getShop=async()=>{
    try {
      const respanse=await Api.getShop(id)
      console.log("les donnes de notre subcategorie dans l'interface shop",respanse.data.data.productId)
      setProducte(respanse.data.data.productId)
    } catch (error) {
      console.log("donner intouvable",error)
    }
  }
  const addCart = async (produit) => {
    if (!produit || !produit._id) {
      console.warn("Produit invalide :", produit);
      return;
    }
    const cartData = {
      id: produit._id,
      ref: produit.ref,
      price: produit.prix,
      description: produit.description,
      image: produit.image,
      quantite: 1,
    };
    console.log("cartData envoyé :", cartData);
    console.log("produit envoyé :", produit);
    dispatch(addToCart(cartData));
  };
  useEffect(()=>{
    getShop()
  },[])
  return (
   <div>
  {/* Page Header Start */}
  <div className="container-fluid bg-secondary mb-5">
    <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight: 300}}>
      <h1 className="font-weight-semi-bold text-uppercase mb-3">Our Shop</h1>
      <div className="d-inline-flex">
        <p className="m-0"><a href>Home</a></p>
        <p className="m-0 px-2">-</p>
        <p className="m-0">Shop</p>
      </div>
    </div>
  </div>
  {/* Page Header End */}
  {/* Shop Start */}
  <div className="container-fluid pt-5">
    <div className="row px-xl-5">
      
      {/* Shop Sidebar Start */}
      <div className="col-lg-3 col-md-12">
        {/* Price Start */}
        <div className="border-bottom mb-4 pb-4">
          <h5 className="font-weight-semi-bold mb-4">Filter by price</h5>
          <form>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" defaultChecked id="price-all" />
              <label className="custom-control-label" htmlFor="price-all">All Price</label>
              <span className="badge border font-weight-normal">1000</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="price-1" />
              <label className="custom-control-label" htmlFor="price-1">$0 - $100</label>
              <span className="badge border font-weight-normal">150</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="price-2" />
              <label className="custom-control-label" htmlFor="price-2">$100 - $200</label>
              <span className="badge border font-weight-normal">295</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="price-3" />
              <label className="custom-control-label" htmlFor="price-3">$200 - $300</label>
              <span className="badge border font-weight-normal">246</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="price-4" />
              <label className="custom-control-label" htmlFor="price-4">$300 - $400</label>
              <span className="badge border font-weight-normal">145</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between">
              <input type="checkbox" className="custom-control-input" id="price-5" />
              <label className="custom-control-label" htmlFor="price-5">$400 - $500</label>
              <span className="badge border font-weight-normal">168</span>
            </div>
          </form>
        </div>
        {/* Price End */}
        {/* Color Start */}
        <div className="border-bottom mb-4 pb-4">
          <h5 className="font-weight-semi-bold mb-4">Filter by color</h5>
          <form>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" defaultChecked id="color-all" />
              <label className="custom-control-label" htmlFor="price-all">All Color</label>
              <span className="badge border font-weight-normal">1000</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="color-1" />
              <label className="custom-control-label" htmlFor="color-1">Black</label>
              <span className="badge border font-weight-normal">150</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="color-2" />
              <label className="custom-control-label" htmlFor="color-2">White</label>
              <span className="badge border font-weight-normal">295</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="color-3" />
              <label className="custom-control-label" htmlFor="color-3">Red</label>
              <span className="badge border font-weight-normal">246</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="color-4" />
              <label className="custom-control-label" htmlFor="color-4">Blue</label>
              <span className="badge border font-weight-normal">145</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between">
              <input type="checkbox" className="custom-control-input" id="color-5" />
              <label className="custom-control-label" htmlFor="color-5">Green</label>
              <span className="badge border font-weight-normal">168</span>
            </div>
          </form>
        </div>
        {/* Color End */}
        {/* Size Start */}
        <div className="mb-5">
          <h5 className="font-weight-semi-bold mb-4">Filter by size</h5>
          <form>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" defaultChecked id="size-all" />
              <label className="custom-control-label" htmlFor="size-all">All Size</label>
              <span className="badge border font-weight-normal">1000</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="size-1" />
              <label className="custom-control-label" htmlFor="size-1">XS</label>
              <span className="badge border font-weight-normal">150</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="size-2" />
              <label className="custom-control-label" htmlFor="size-2">S</label>
              <span className="badge border font-weight-normal">295</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="size-3" />
              <label className="custom-control-label" htmlFor="size-3">M</label>
              <span className="badge border font-weight-normal">246</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
              <input type="checkbox" className="custom-control-input" id="size-4" />
              <label className="custom-control-label" htmlFor="size-4">L</label>
              <span className="badge border font-weight-normal">145</span>
            </div>
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between">
              <input type="checkbox" className="custom-control-input" id="size-5" />
              <label className="custom-control-label" htmlFor="size-5">XL</label>
              <span className="badge border font-weight-normal">168</span>
            </div>
          </form>
        </div>
        {/* Size End */}
      </div>
      {/* Shop Sidebar End */}
      {/* Shop Product Start */}
      <div className="col-lg-9 col-md-12">
        <div className="row pb-3">
          {producte?.length>0?(
            producte?.map((i)=>
            (<div className="col-lg-4 col-md-6 col-sm-12 pb-1">
            <div className="card product-item border-0 mb-4">
              <div className="card-header product-img position-relative overflow-hidden bg-transparent border p-0">
                <img className="img-fluid w-100" src={`http://localhost:3000/${i?.image}`} alt ={i?.description}/>
              </div>
              <div className="card-body border-left border-right text-center p-0 pt-4 pb-3">
                <h6 className="text-truncate mb-3">{i?.ref}</h6>
                <div className="d-flex justify-content-center">
                  <h6>{i?.prix}</h6>
                </div>
              </div>
              <div className="card-footer d-flex justify-content-between bg-light border">
                <Link to={`/Deatils/${i._id}`} className="btn btn-sm text-dark p-0"><i className="fas fa-eye text-primary mr-1" />View Detail</Link>
            <a onClick={()=>addCart(i)} className="btn btn-sm text-dark p-0"><i className="fas fa-shopping-cart text-primary mr-1" />Add To Cart</a>
              </div>
            </div>
           </div>))
           ):(<p className="text-center">aucune producte disponible</p>)}
          
          
          
          <div className="col-12 pb-1">
            <nav aria-label="Page navigation">
              <ul className="pagination justify-content-center mb-3">
                <li className="page-item disabled">
                  <a className="page-link" href="#" aria-label="Previous">
                    <span aria-hidden="true">«</span>
                    <span className="sr-only">Previous</span>
                  </a>
                </li>
                <li className="page-item active"><a className="page-link" href="#">1</a></li>
                <li className="page-item"><a className="page-link" href="#">2</a></li>
                <li className="page-item"><a className="page-link" href="#">3</a></li>
                <li className="page-item">
                  <a className="page-link" href="#" aria-label="Next">
                    <span aria-hidden="true">»</span>
                    <span className="sr-only">Next</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
      {/* Shop Product End */}
    </div>
  </div>
  {/* Shop End */}
</div>

  )
}

export default Shop
