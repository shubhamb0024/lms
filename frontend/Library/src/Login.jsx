import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.css';
import axios from "axios";

const Login = ({setPage, setUserRole}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

     alert("Login button clicked");

    try{

        const res = await axios.post(
            "http://localhost:5000/login",
            {
                email: formData.email,
                password: formData.password
            },
            {
                withCredentials: true
            }
        );

        alert(res.data.message);
        
        setUserRole(res.data.role);
        setPage("dashboard");

    }
    catch(err){

        alert(err.response.data);

    }

};

  return (
    <div className="login-container">
      <div className="blur-dot top-left"></div>
      <div className="blur-dot bottom-right"></div>
      
      <div className="card login-card">
        <div className="card-body p-5">
          <h2 className="card-title text-center mb-4">LOGIN FORM</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-person"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-lock"></i>
                </span>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary btn-lg">
                LOGIN
              </button>
            </div>

            <div className="text-center mt-4">
              <p className="mb-0">
                Don't have an account?{' '}
                <button
                  type="button"
                  className="btn btn-link text-decoration-none fw-bold p-0 align-baseline"
                  onClick={() => setPage("register")}
                >
                  Register here
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
