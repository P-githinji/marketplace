import { useState } from 'react';
import bgImage from '../assets/fav.jpg'
import { useNavigate }   from "react-router-dom"


function SignUp({ setIsLoggedIn }){

    const navigate = useNavigate();

  // Form state
  const [name, setName] = useState(""); // optional: for future use
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState(""); // optional: for future use

  const handleSignup = async (e) => {
    e.preventDefault();

    // Simple password match check
    if (!email || !password) {
    alert("Email and password are required");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

    const data = { username: email, password: password };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        // Save token
        localStorage.setItem("token", result.token);
        setIsLoggedIn(true);
        navigate("/Dashboard"); // redirect to dashboard
      } else {
        alert(result.error || "Signup failed");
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
      }}
    >

<form
onSubmit={handleSignup}
className="p-4 rounded shadow-lg bg-dark bg-opacity-75" style={{width:"350px"}}
>
    <h2 className="text-center mb-2 fw-bold">Create Account</h2>
    <div className="mb-2 mt-1">
        <label className="form-label">Name: </label>
    <input  type="text" className="form-control" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)}/>
    </div>
    

<div className="mb-2 mt-1">
    <label className="form-label">Email: </label>
    <input type="email" className="form-control"placeholder="pgm@gmail.com" value={email} onChange={(e)=>setEmail(e.target.value)}/>
</div>
    


    <div className="mb-2 mt-1"><label className="form-label">Password: </label>
    <input type="password" className="form-control"  autoComplete="off" placeholder="create password" value={ password } onChange={(e)=>setPassword(e.target.value)}/>
    </div>


    <div className="mb-2 mt-1">
        <label className="form-label">Confirm password: </label>
    <input type="password" className="form-control"  autoComplete="off" placeholder="confirm password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}/>
    </div>


    <div className="mb-2 mt-1">
        <label className="form-label ">Phone no: </label>
    <input type="tel" className="form-control" placeholder=" enter phone number" value={phone} onChange={(e)=>setPhone(e.target.value)}/>
    </div>


    <div className="text-center">
<button type="submit" className="btn btn-primary mt-1">Submit</button>

    </div>

<div className="mb-2 mt-1">
<p className="text-center mt-1 text-white">
  Already have an account?{" "}
  <a href="/Login" className="text-warning fw-bold text-decoration-none">
    Log in
  </a>
</p>

</div>
    
</form>
</div>
    </>)
}

export default SignUp;