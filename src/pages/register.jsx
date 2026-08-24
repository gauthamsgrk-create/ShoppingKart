import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './register.css';

function Register(){

    const navigate=useNavigate();
    const [user,setUsers]=useState({

        username:"",
        email:"",
        password:"",
        confirmpassword:""

    });

    function Resgisterinput(e){

        setUsers({
            ...user,

            [e.target.name]:e.target.value
        });

        
    }

    function ResgisterNew(){

        if(
            !user.username||
            !user.email||
            !user.password||
            !user.confirmpassword
        ){
            alert("All fields are required");
            return;

        }

        else if(user.password !== user.confirmpassword)
        {
            alert("password does not match");
            return;
        }
        localStorage.setItem("user",JSON.stringify(user));

        alert("Registration Successful");
        navigate("/login");

    };


    return(

        <div className="register-page">
            <div className="register-container">
                <div className="register-card">
                    <div className="register-header">
                        <div className="register-ornament">◆</div>
                        <h1 className="register-title">Join ShopKart</h1>
                        <p className="register-subtitle">Create your account to discover elegance</p>
                    </div>
                    
                    <div className="register-form">
                        <div className="form-group">
                            <label className="form-label">Username</label>
                            <input 
                                type="text" 
                                className="form-input" 
                                placeholder="Enter your username"
                                name="username"
                                value={user.username}
                                onChange={Resgisterinput}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input 
                                type="email" 
                                className="form-input" 
                                placeholder="Enter your email"
                                name="email"
                                value={user.email}
                                onChange={Resgisterinput}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input 
                                type="password" 
                                className="form-input" 
                                placeholder="Create a password"
                                name="password"
                                value={user.password}
                                onChange={Resgisterinput}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Confirm Password</label>
                            <input 
                                type="password" 
                                className="form-input" 
                                placeholder="Confirm your password"
                                name="confirmpassword"
                                value={user.confirmpassword}
                                onChange={Resgisterinput}
                            />
                        </div>

                        <button className="register-btn" onClick={ResgisterNew}>
                            Create Account
                        </button>
                    </div>

                    <div className="register-footer">
                        <p>Already a member? <a href="/login">Sign In</a></p>
                    </div>
                </div>
            </div>
        </div>

    );
}
export default Register;