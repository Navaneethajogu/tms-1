import React from "react";
import './register.css';

const Register =()=> {
    return(
        <div className="main-container">
            <form>
                <div className="mini-container">
                <h1 className="h11">Register form</h1>
                    <div className="form-container">
                       <label for =" Name">First Name</label>
                       <input type="text" name ="name" placeholder="Enter First Name"/>
                    </div>
                    <div className="form-container">
                        <label for =" Name">Last Name</label>
                        <input type="text" name ="name" placeholder="Enter Last Name"/>
                    </div>
                    <div className="form-container">
                        <label for =" Email">Email</label>
                        <input type="text" name ="email" placeholder="Enter Email"/>
                    </div>
                    <div className="form-container">
                       <label for =" Password">Password</label>
                       <input type="text" name ="password" placeholder="Enter Password"/>
                    </div>
                    <div className="form-container">
                       <label for =" Confirm password">ConfirmPassword</label>
                       <input type="text" name ="confirm password" placeholder="Enter Confirm Password"/>
                    </div>
                    
                    <button type="submit">submit</button>
                </div>
            </form>
        </div>
    )
}
export default Register;