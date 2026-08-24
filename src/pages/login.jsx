import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './login.css';

function Login(){

    const navigate=useNavigate();

    const [login,setlogin]=useState({
        email:"",
        password:""
    });

    function Logininput(e){
        setlogin({
            ...login,
            [e.target.name]:e.target.value
        });
    }

    function Loginuser(){

        if(!login.email || !login.password){
            alert("All fields are required");
            return;
        }

        const user=JSON.parse(localStorage.getItem("user"));
        
        if(user.email === login.email && user.password === login.password)
            {
            localStorage.setItem("isLoggedIn","true");
            alert("Login Successful");
            navigate("/product");
        }
        else{
            alert("Login Failed");
        }

    }
        
    
        
    

    return(
        <div className="login-page">
            <div className="login-container">
                <div className="login-card">
                    <div className="login-header">
                        <div className="login-ornament">◆</div>
                        <h1 className="login-title">Welcome Back</h1>
                        <p className="login-subtitle">Sign in to continue your elegant journey</p>
                    </div>
                    
                    <div className="login-form">
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input 
                                type="email" 
                                className="form-input" 
                                placeholder="Enter your email"
                                name="email"
                                value={login.email}
                                onChange={Logininput}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input 
                                type="password" 
                                className="form-input" 
                                placeholder="Enter your password"
                                name="password"
                                value={login.password}
                                onChange={Logininput}
                            />
                        </div>

                        <button className="login-btn" onClick={Loginuser}>
                            Sign In
                        </button>
                    </div>

                    <div className="login-footer">
                        <p>New to ShopKart? <a href="/register">Create Account</a></p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Login;