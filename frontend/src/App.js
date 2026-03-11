import { BrowserRouter as Router , Routes , Route } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Deatils from "./pages/Deatils";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Registre from "./pages/Registre";
import Forgetpassword from "./pages/Forgetpassword";
import Resetpassword from "./pages/Resetpassword";
import UpdateProfilUser from "./pages/UpdateProfilUser";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}>
        <Route path="/" element={<Layout/>}/>
        <Route path="/Deatils/:id" element={<Deatils/>}/>
        <Route path="/Cart" element={<Cart/>}/>
        <Route path="/Checkout" element={<Checkout/>}/>
        <Route path="/Shop/:id" element={<Shop/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/UpdateProfil" element={<UpdateProfilUser/>}/>
        </Route>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Registre" element={<Registre/>}/>
        <Route path="/resetpassword/:token" element={<Resetpassword/>}/>
        <Route path="/Forgetpassword" element={<Forgetpassword/>}/>

      </Routes>
      
    </Router>
  );
}

export default App;
