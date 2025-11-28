import React, { useState }  from "react";
import { useNavigate } from "react-router-dom";

function  Sell(){
const navigate = useNavigate()
const [isLoggedIn,setIsLoggedIn] =useState(false)

function handleClick(){

if(isLoggedIn===false){
    setIsLoggedIn(navigate('/login'))
}
else{
    setIsLoggedIn(navigate('/Signup'))
}

}

    return(
        <>
        <button type="button" className="btn btn-outline-warning btn-lg me-7" onClick={handleClick}><b>Sell Now</b></button>
        </>
    )
}
export default Sell;