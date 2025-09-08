import React from "react";
import './login.css';


const Login = () => {
    return(
        <div className="login-container">
            <form>
                <div className= "Login-form">
                    <h2>Login form</h2>
                    <div  className="form-group">
                        <label for ='email'>Email</label>
                        <input type="text" name ="name" placeholder="Enter Email"/>
                    </div>
                    <div className="form-group">
                        <label for ='password'>Name</label>
                        <input type="number" name ="name" placeholder="Enter Password"/>
                    </div>
                    <button type="Submit">Submit</button>
                </div>
            </form>
        </div>
    )
}
export default Login;