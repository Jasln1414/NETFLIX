import React, { useState } from 'react';
import './Login.css';
import logo from '../../assets/logo.png';
import {login,signup} from '../../firebase'
import netflix_spinner from '../../assets/netflix_spinner.gif'


const Login = () => {
  const [signState, setSignState] = useState("Sign In");
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const [loading,setLoading]=useState(false);
    const user_auth=async (e)=>{
        e.preventDefault();
        setLoading(true);
        if(signState==='Sign In'){
            await login(email,password);
        }else{
            await signup(name,email,password);
        }
        setLoading(false);
    }
  return (
    loading?<div className="login_spinner">
        <img src={netflix_spinner} alt="" />
    </div>:
    <div className="login">
      <img src={logo} alt="Netflix Logo" className="login-logo" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form>
          {signState === "Sign Up" ? <input
          value={name} onChange={(e)=>{setName(e.target.value)}}
          type="text" placeholder="Your name" /> : null}
          <input 
           value={email} onChange={(e)=>{setEmail(e.target.value)}}
          type="email" placeholder="Email" />
          <input 
           value={password} onChange={(e)=>{setPassword(e.target.value)}}
          type="password" placeholder="Password" />
          <button onClick={user_auth} type="submit">{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          <div>
           
                {signState==="Sign In"? <p> New to Netflix? <span onClick={()=>{setSignState("Sign Up")}}>Sign Up Now</span>
                    </p>:<p>
                
                Already have an account? <span onClick={()=>{setSignState("Sign In")}}>Sign In Now</span>
              </p> }
             
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
/*// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCccWJR-wJqwy08eagAUxTE5UVMGpgvMls",
  authDomain: "netflix-clone-18d5f.firebaseapp.com",
  projectId: "netflix-clone-18d5f",
  storageBucket: "netflix-clone-18d5f.firebasestorage.app",
  messagingSenderId: "570595436026",
  appId: "1:570595436026:web:424a711a92f84b3cbd3043",
  measurementId: "G-SHGXBQSHEB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);*/