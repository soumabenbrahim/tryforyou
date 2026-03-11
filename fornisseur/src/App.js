import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom';
import HomeF from './pages/HomeF';
import LayoutF from './pages/LayoutF';

function App() {
  return (
   <Router>
    <Routes>
      <Route path="/" element={<HomeF/>}>
      <Route path='/' element={<LayoutF/>}/>
      </Route>
    </Routes>
   </Router>
  );
}

export default App;
