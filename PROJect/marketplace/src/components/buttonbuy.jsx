import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Buy({className}){
const navigate =useNavigate();
const [isloggedIn,setIsLoggedIn]=useState(false)



function handleClick(){
        if(isloggedIn===false){
            setIsLoggedIn(navigate('/login'))
        }
        else{
           setIsLoggedIn (navigate('/Signup'))
        }

    }


    return(
<>
<button type="button" className={`btn btn-warning btn-lg me-2 ${className}`} onClick={handleClick}><b>Buy Now</b></button>

</>
    )
}
export default Buy;