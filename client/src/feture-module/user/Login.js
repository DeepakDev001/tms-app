import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Button, Form, FormGroup, Input, Label, Alert } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// 🔹 Redux
import { useAppDispatch } from "../../core/data/redux/store";
import { loginUser } from "../../core/data/redux/action/user/userLoginAction";
import { all_routes } from "../router/all_routers";

const Login = () => {
  const route = all_routes;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.userModule.auth
  );

  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error("Please enter email and password");
      return;
    }

    dispatch(loginUser(formData))
      .unwrap()
      .then(() => {
        toast.success("Login successful!");
        navigate(route.tasks);
      })
      .catch((err) => {
        toast.error(err || "Login failed");
      });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh", backgroundColor: "#f5f6fa" }}
    >
      <Form
        onSubmit={handleSubmit}
        style={{
          padding: "2rem",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0,0,0,0.1)",
          backgroundColor: "#fff",
          width: "400px",
        }}
      >
        <h3 className="text-center mb-4">Login</h3>

        {error && <Alert color="danger">{error}</Alert>}

        <FormGroup>
          <Label>Email</Label>
          <Input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </FormGroup>

        <FormGroup>
          <Label>Password</Label>
          <Input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
          />
        </FormGroup>

        <Button type="submit" color="primary" className="w-100" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>

        <div className="text-center mt-3">
          <Link to="/register">New User? Register Here</Link>
        </div>
      </Form>
    </div>
  );
};

export default Login;
