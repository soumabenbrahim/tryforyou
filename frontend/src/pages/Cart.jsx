import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart, decrementFromCart, IncrementFromCart, removeFromCart } from '../redux/CartSlice'

function Cart() {
  const dispatch=useDispatch()
  const cartData = useSelector((state)=>state.cart.items)
  const subTotal = useSelector((state)=>state.cart.totalPrice)


  return (
   <div>
  {/* Page Header Start */}
  <div className="container-fluid bg-secondary mb-5">
    <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight: 300}}>
      <h1 className="font-weight-semi-bold text-uppercase mb-3">Shopping Cart</h1>
      <div className="d-inline-flex">
        <p className="m-0"><a href>Home</a></p>
        <p className="m-0 px-2">-</p>
        <p className="m-0">Shopping Cart</p>
      </div>
    </div>
  </div>
  {/* Page Header End */}
  {/* Cart Start */}
  <div className="container-fluid pt-5">
    <div className="row px-xl-5">
      <div className="col-lg-8 table-responsive mb-5">
        <table className="table table-bordered text-center mb-0">
          <thead className="bg-secondary text-dark">
            <tr>
              <th>Products</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody className="align-middle">
            {cartData.map((i)=>(
              <tr key={i.id}>
              <td className="align-middle"><img src={`http://localhost:3000/${i?.image}`} alt={i.description} style={{width: 50}} /> {i.ref} </td>
              <td className="align-middle"> {i.price} </td>
              <td className="align-middle">
                <div className="input-group quantity mx-auto" style={{width: 100}}>
                  <div className="input-group-btn">
                    <button className="btn btn-sm btn-primary btn-minus" onClick={()=>dispatch(decrementFromCart(i))}>
                      <i className="fa fa-minus" />
                    </button>
                  </div>
                  <input type="text" className="form-control form-control-sm bg-secondary text-center" value={i.quantite} />
                  <div className="input-group-btn">
                    <button className="btn btn-sm btn-primary btn-plus" onClick={()=>dispatch(IncrementFromCart(i))}>
                      <i className="fa fa-plus" />
                    </button>
                  </div>
                </div>
              </td>
              <td className="align-middle">${i.price * i.quantite}</td>
              <td className="align-middle"><button className="btn btn-sm btn-primary" onClick={()=>dispatch(removeFromCart(i))}><i className="fa fa-times" /></button></td>
            </tr>
            ))}
            
          </tbody>
        </table>
      </div>
      <div className="col-lg-4">
        <form className="mb-5" action>
          <div className="input-group">
            <div className="input-group-append">
              <button className="btn btn-primary" onClick={()=>dispatch(clearCart())}>Clear all</button>
            </div>
          </div>
        </form>
        <div className="card border-secondary mb-5">
          <div className="card-header bg-secondary border-0">
            <h4 className="font-weight-semi-bold m-0">Cart Summary</h4>
          </div>
          <div className="card-body">
            <div className="d-flex justify-content-between mb-3 pt-1">
              <h6 className="font-weight-medium">Subtotal</h6>
              <h6 className="font-weight-medium">${subTotal}</h6>
            </div>
            <div className="d-flex justify-content-between">
              <h6 className="font-weight-medium">Shipping</h6>
              <h6 className="font-weight-medium">$10</h6>
            </div>
          </div>
          <div className="card-footer border-secondary bg-transparent">
            <div className="d-flex justify-content-between mt-2">
              <h5 className="font-weight-bold">Total</h5>
              <h5 className="font-weight-bold">${subTotal + 10}</h5>
            </div>
            <button className="btn btn-block btn-primary my-3 py-3">Proceed To Checkout</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Cart End */}
</div>

  )
}

export default Cart
