import { ItemProvider}  from "./context.jsx";
import HomePage from "./pages/homepage.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import React, { useState } from "react"
import About from "./pages/aboutpage.jsx";
import SignUp from  "./pages/signup.jsx";
import Login from "./pages/login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Electronics from "./pages/electronics.jsx";
import Furniture from  "./pages/furniture.jsx";
import Services from  "./pages/services.jsx"
import Sell from "./pages/sellpage.jsx"
import Buying from "./pages/buy.jsx"
import Selleritems from "./pages/sellerspage.jsx";
import Edit from "./pages/edit.jsx";





function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
    <ItemProvider>
    <Routes>
    <Route path="/" element={<HomePage /> } />
    <Route path="/About" element={<About />} />
    <Route path="/SignUp" element={<SignUp />}/>
    <Route path="/login" element={<Login setIsLoggedIn= {setIsLoggedIn}/>} />
    <Route path="/dashboard" element={localStorage.getItem("token") ? <Dashboard /> : <Navigate to="/login" replace/>}/>
    <Route path="/electronics" element={<Electronics />}/>
    <Route path="/furniture" element={<Furniture/>} />
    <Route path="/services" element={<Services />} />
    <Route path="/sellpage" element={localStorage.getItem("token") ? <Sell /> : <Navigate to="/login" replace/>} />
    <Route path="/buy" element={<Buying />} />
    <Route path="/sellersitems" element={<Selleritems />} />
    <Route path="/editpage/:id" element={<Edit />} />
      </Routes>

</ItemProvider>

    </>
  )
}

export default App
