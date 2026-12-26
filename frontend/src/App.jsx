
import { Navigate, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Sign from "./pages/Sign";
import Login from "./pages/Login";
import Laptops from "./pages/Laptops";
import Details from "./pages/Details";

import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>

        <Route path ="/" element={<Home/>}/>
        <Route path="/Home" element={<Home />} />
  
        <Route path="/sign" element={<Sign />} />

      
        <Route path="/signup" element={<Sign />} />
          
        <Route path='/' element={<Navigate to="/login" />} />

 
        <Route path="/login" element={<Login />} />

        <Route path="/laptops" element={<Laptops />} />

        <Route path="/laptops/:id" element={<Details />} />
      </Routes>
    </div>
  );
}

export default App;
