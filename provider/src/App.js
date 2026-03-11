import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router , Routes , Route } from "react-router-dom";
import HomeP from './pages/HomeP';
import Layout from './pages/Layout';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ResetPasswordP from './pages/ResetPasswordP';
import ConfirmeEmail from './pages/ConfirmeEmail';
import ForgetPasswordP from './pages/ForgetPasswordP';
import PrivateRoute from './components/PraviteRoute';
import PublicRoute from './components/PublicRoute';
import Employer from './pages/Employer';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={
          <PrivateRoute>
            <HomeP/>
          </PrivateRoute>
          }>
        <Route path='/' element={<Layout/>}/>
        <Route path='/producte' element={<Employer/>}/> 
        </Route>  
        <Route path='/signin' element={
          <PublicRoute>
            <SignIn/>
          </PublicRoute>
          }/>
        <Route path='/signup' element={
          <PublicRoute>
            <SignUp/>
          </PublicRoute>
          }/>
        <Route path='/resetpassword/:token' element={
          <PublicRoute>
            <ResetPasswordP/>
          </PublicRoute>
          }/>
        <Route path='/confirme' element={
          <PublicRoute>
            <ConfirmeEmail/>
          </PublicRoute>
          }/>
        <Route path='/forgetpw' element={
          <PublicRoute>
            <ForgetPasswordP/>
          </PublicRoute>
          }/>
        
      </Routes>
    </Router>
  );
}

export default App;
