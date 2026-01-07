import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";



export default function Login() {

  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // mock login check
    if (email === "admin@gmail.com" && pass === "5732") {
      localStorage.setItem("loggedIn", true);
      navigate("/Dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    
      <div className="login-container">
  <div className="login-box">
      <div className='in'>
        <h2>Bookxpert</h2>
      </div>

      <form onSubmit={handleLogin}>
        <div className='input'>
            <h3>login</h3>
          <input 
            type='email' 
            placeholder='email-id'
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input 
            type='password' 
            placeholder='password'
            onChange={(e)=>setPass(e.target.value)}
          />
        </div>
           
          <div className='btn'> <button type='submit'>Submit</button> </div>
      </form>
    </div>
    </div>
  );
}
