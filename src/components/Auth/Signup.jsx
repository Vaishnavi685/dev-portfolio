import React, {useState} from "react";
import "../../styles/auth.css";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth,db } from "../../firebase";  // Adjust the import path as necessary
import { getFirestore, doc, setDoc  } from "firebase/firestore";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");

  const [error, setError] = useState(null); // State for error messages                 
    const [success, setSuccess] = useState(null); // State for success messages     
    const [loading, setLoading] = useState(false); // State for loading indicator   
    const handleSignup = async (e) => { 
    e.preventDefault();
    setLoading(true); // Start loading
    setError(null);
    setSuccess(null);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      const user = auth.currentUser;
      //console.log(user);
      if(user){
        await setDoc(doc(db, "users", user.uid), {
          firstName: fname,
          lastName: lname,
          email: user.email,
          createdAt: new Date(),
       });
       console.log("User created and stored in Firestore:", user.uid);
     }
    //  setSuccess("Signup successful! You can now log in.");
    }catch (err) {
      setError(err.message);
    }   
    setLoading(false); // End loading
  }

    return (
    <div className="auth-container">
        <h2>Sign Up</h2>
        <form onSubmit={handleSignup}>
        <div className="mb-3">
        <input
            type ="text"
            placeholder="First Name"
            value={fname}
            onChange={(e) => setFname(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
        <input
           type ="text"
           placeholder="Last Name"
           value={lname}
           onChange={(e) => setLname(e.target.value)}
           required  
        />
        </div>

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
        <button type="submit" disabled={loading}>       
            {loading ? "Signing Up..." : "Sign Up"}
        </button>
        {error && <p className="error-message">{error}</p>} 
        {success && <p className="success-message">{success}</p>}
        </form>
    </div>
    );
};

export default Signup;