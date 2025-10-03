import {auth } from "../../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

function SignInWithGoogle() {

    function  googleSignIn(){
        const provider = new GoogleAuthProvider();
        signInWithPopup(auth, provider)
        .then(async (result) => {
            console.log(result);
            if(result.user){
              window.location.href = "./profileview"; // Redirect to home page after login
            }
        });
       
    }

    return (
        <div>
            
            <div style = {{display: "flex", justifyContent: "center", cursor: "pointer"}}
                onClick={googleSignIn}
            >
                {/*<button>Sign In with Google</button> */}
                <img src = {require("./google.png")} width={"60%"}/>
                
            </div>
        </div>
    )
}

export default SignInWithGoogle;