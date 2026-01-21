import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser, toggleLogin, toggleRegister } from "../redux/actions/authActions";

const LoginRegister = () => {
  const login = useSelector((state) => state.authReducer.login);
  const register = useSelector((state) => state.authReducer.register);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Get url path to determine whether to show login or register form
  const path = window.location.pathname;
  const dispatch = useDispatch();
  if (path === "/login" && !login) {
    dispatch(toggleLogin());
  } else if (path === "/register" && !register) {
    dispatch(toggleRegister());
  }

  const navigate = useNavigate();
  // Register new user
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    // Navigate to login form only if registration is successful
    dispatch(registerUser(registerData))
      .then(() => {
        setRegisterData({ username: "", email: "", password: "" });
        navigate("/login");
        dispatch(toggleLogin());
      })
      .catch((error) => {
        // Registration failed, error is already displayed via toast
      });
  };

  // Login user
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Dispatch login action
    dispatch(loginUser(loginData))
      .then(() => {
        setLoginData({ email: "", password: "" });
        navigate("/");
      })
      .catch((error) => {
        // Login failed, error is already displayed via toast
      });
  };

  return (
    <>
      {login && (
        <Form className="mt-4 w-50 mx-auto" onSubmit={handleLoginSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              name="email"
              onChange={handleLoginChange}
              value={loginData.email}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              name="password"
              onChange={handleLoginChange}
              value={loginData.password}
            />
          </Form.Group>
          <Button variant="primary" type="submit">
            Login
          </Button>
        </Form>
      )}
      {register && (
        <Form className="mt-4 w-50 mx-auto" onSubmit={handleRegisterSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              name="username"
              onChange={handleRegisterChange}
              value={registerData.username}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              name="email"
              onChange={handleRegisterChange}
              value={registerData.email}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              name="password"
              onChange={handleRegisterChange}
              value={registerData.password}
            />
          </Form.Group>
          <Button variant="primary" type="submit">
            Register
          </Button>
        </Form>
      )}
    </>
  );
};

export default LoginRegister;
