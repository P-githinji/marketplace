import { useState } from "react";
import bgImage from "../assets/fav.jpg"
import { useNavigate }   from "react-router-dom"
function Login({ setIsLoggedIn }){

  const navigate = useNavigate();

  const[email,setEmail]= useState("");
  const[password,setPassword]=useState("")

   const handleLogin = async (e) => {
e.preventDefault();

const data = {username:email,password:password};

try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        localStorage.setItem("token", result.token);
        setIsLoggedIn(true);
        navigate("/Dashboard");
      } else {
        alert(result.error || "Invalid credentials");
      }
    } catch (error) {
      alert("Network error");
    }
  };

    return(<>
<div
      className="d-flex justify-content-center align-items-center text-white  "
      style={{
        height: "100vh",
        width: "100vw",
        backgroundImage: `url(${bgImage})`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",      // ✅ removes repetition
    backgroundAttachment: "fixed",
      }}
    >

<form onSubmit={handleLogin}
className="p-4 rounded shadow-lg bg-dark bg-opacity-75" style={{width:"350px"}}
>
    <h2 className="text-center mb-4 fw-bold">Welcome Back</h2>
    
    

<div className="mb-2 mt-1">
    <label className="form-label">Email: </label>
    <input type="email" className="form-control"placeholder="pgm@gmail.com" value={ email }  onChange={(e)=>setEmail(e.target.value)} />
</div>
    


    <div className="mb-2 mt-1"><label className="form-label">Password: </label>
    <input type="password" className="form-control"  autoComplete="off" placeholder="create password" value={ password } onChange={(e)=> setPassword(e.target.value)} />
    </div>



    <div className="text-center">
<button type="submit" className="btn btn-primary mt-1" >Login</button>

    </div>

<div className="mb-2 mt-1">
<p className="text-center mt-1 text-white">
  Don't have an account?{" "}
  <a href="/signup" className="text-warning fw-bold text-decoration-none">
    Sign up
  </a>
</p>

</div>
    
</form>
</div>

    </>)
}

export default Login;