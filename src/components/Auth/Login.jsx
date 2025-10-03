import React, { useState, useEffect } from "react";
import "../../styles/auth.css"; // import your CSS
import SignInWithGoogle from "./signInWithGoogle";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, user } from "../../firebase";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Set dark mode class on body
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  const handleLogin = async(e) => {
    e.preventDefault();
    try{
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("User logged in:", user);
      Window.location.href = "/"; // Redirect to home page after login
    }catch(err){
      console.log(err.message);
    }
    console.log("Login Data:", { email, password });
    // Call your auth service here
  };

  return (
    <div className="auth-container">
      <div className="mode-toggle">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>


      <h2>Login</h2>
      <form onSubmit={handleLogin} >
        <div className="mb-3">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        </div>

        <div className="mb-3">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        </div>
        <button type="submit">Login</button>
    
      
      <p style={{marginTop: "10px"}}>
        New User? <a href="/signup"> Signup Here</a>
      </p>
      {/** <SignInWithGoogle /> **/}
      <SignInWithGoogle/>

      </form>
    </div>
  );
};

export default Login;
