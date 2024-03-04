import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { base_url } from "../baseUrl";

function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const onSubmitHandle = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${base_url}/authentification/login`, {
        email: email,
        password: password,
      });
      
      localStorage.setItem('USER_ID', response.data.data.data._id);
      localStorage.setItem('USER_ROLE', response.data.data.data.__t);
      localStorage.setItem('accessToken', response.data.data.accessToken);
      localStorage.setItem('refreshToken', response.data.data.refreshToken);

      localStorage.setItem('USER', JSON.stringify(response.data));
      
      const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.onmouseenter = Swal.stopTimer;
          toast.onmouseleave = Swal.resumeTimer;
        }
      });
      Toast.fire({
        icon: "success",
        title: "Welcome"
      });

      if (response.data.data.data.__t === 'superAdmin') {
        navigate('/superAdmin');
      } else if (response.data.data.data.__t === 'internautes') {
        navigate('/internaute');
      } else {
        navigate('/patient');
      }

    } catch (error) {
      const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.onmouseenter = Swal.stopTimer;
          toast.onmouseleave = Swal.resumeTimer;
        }
      });
      Toast.fire({
        icon: "error",
        title: "Email or Password invalid"
      });
      console.error('Error login :', error);
    }
  };

  return (
    <>
      {/* **************** MAIN CONTENT START **************** */}
      <main>
        {/* =======================
Main Content START */}
        <section className="vh-xxl-100">
          <div className="container h-100 d-flex px-0 px-sm-4">
            <div className="row justify-content-center align-items-center m-auto">
              <div className="col-12">
                <div className="bg-mode shadow rounded-3 overflow-hidden">
                  <div className="row g-0">
                    {/* Vector Image */}
                    <div className="col-lg-6 d-flex align-items-center order-2 order-lg-1">
                      <div className="p-3 p-lg-5">
                        <img src="assets/images/element/signin.svg" />
                      </div>
                      {/* Divider */}
                      <div className="vr opacity-1 d-none d-lg-block" />
                    </div>
                    {/* Information */}
                    <div className="col-lg-6 order-1">
                      <div className="p-4 p-sm-7">
                        {/* Logo */}
                        <a href="index.html">
                          <img
                            className="h-50px mb-4"
                            src="assets/images/logo-icon.svg"
                            alt="logo"
                          />
                        </a>
                        {/* Title */}
                        <h1 className="mb-2 h3">Welcome back</h1>
                        <p className="mb-0">
                          New here?<Link to="/register"> Create an account</Link>
                        </p>
                        {/* Form START */}
                        <form className="mt-4 text-start" onSubmit={onSubmitHandle}>
                          {/* Email */}
                          <div className="mb-3">
                            <label className="form-label">Email id</label>
                            <input type="email" className="form-control" 
                            value={email} onChange={(e) => setEmail(e.target.value)} />
                          </div>
                          {/* Password */}
                          <div className="mb-3 position-relative">
                            <label className="form-label">Password</label>
                            <input
                              className="form-control fakepassword"
                              type="password"
                              id="psw-input"
                              value={password} onChange={(e) => setPassword(e.target.value)}
                            />
                            <span className="position-absolute top-50 end-0 translate-middle-y p-0 mt-3">
                              <i className="fakepasswordicon fas fa-eye-slash cursor-pointer p-2" />
                            </span>
                          </div>
                          {/* Remember me */}
                          <div className="mb-3 d-sm-flex justify-content-between">
                            <Link to="/forgotPassword">Forgot password?</Link>
                          </div>
                          {/* Button */}
                          <div>
                            <button
                              type="submit"
                              className="btn btn-primary w-100 mb-0"
                            >
                              Login
                            </button>
                          </div>
                          {/* Divider */}
                          <div className="position-relative my-4">
                            <hr />
                            <p className="small bg-mode position-absolute top-50 start-50 translate-middle px-2">
                              Or sign in with
                            </p>
                          </div>
                          {/* Google and facebook button */}
                          <div className="vstack gap-3">
                            <a href="#" className="btn btn-light mb-0">
                              <i className="fab fa-fw fa-google text-google-icon me-2" />
                              Sign in with Google
                            </a>
                          </div>
                          {/* Copyright */}
                          <div className="text-primary-hover text-body mt-3 text-center">
                            {" "}
                            Copyrights ©2024 Booking. Build by{" "}
                            <a
                              href="https://www.webestica.com/"
                              className="text-body"
                            >
                              Webestica
                            </a>
                            .{" "}
                          </div>
                        </form>
                        {/* Form END */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* =======================
Main Content END */}
      </main>
      {/* **************** MAIN CONTENT END **************** */}
    </>
  );
}

export default Login;