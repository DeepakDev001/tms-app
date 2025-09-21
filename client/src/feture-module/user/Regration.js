import React, { useState, useEffect } from "react";
import { Button, Form, FormGroup, Input, Label, Alert } from "reactstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

//=== Redux action
import { userRegistration } from "../../core/data/redux/action/user/userActions";

const Register = () => {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.userModule.user);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "User",
    });

    const [formError, setFormError] = useState({});

    // ===== Validation =====
    const validate = () => {
        const errors = {};
        if (!formData.name.trim()) errors.name = "Name is required";
        if (!formData.email.trim()) errors.email = "Email is required";
        if (!formData.password.trim()) errors.password = "Password is required";
        return errors;
    };

    // ===== Handle Input Change =====
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // ===== Handle Submit =====
    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setFormError(validationErrors);
            return;
        }
        setFormError({});

        dispatch(userRegistration(formData))
            .unwrap()
            .then((res) => {
                toast.success(res.message || "User registered successfully!");
                setFormData({ name: "", email: "", password: "", role: "User" });
            })
            .catch((err) => {
                toast.error(err || "Registration failed");
            });
    };

    //======= JSX Return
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
                <h3 className="text-center mb-4">User Registration</h3>

                {/*===== Show Redux Error ========*/}
                {error && <Alert color="danger">{error}</Alert>}

                <FormGroup>
                    <Label>Name <span className="text-danger">*</span></Label>
                    <Input
                        type="text"
                        name="name"
                        placeholder="Enter full name"
                        value={formData.name}
                        onChange={handleChange}
                        invalid={!!formError.name}
                    />
                    {formError.name && <div className="text-danger">{formError.name}</div>}
                </FormGroup>

                <FormGroup>
                    <Label>Email <span className="text-danger">*</span></Label>
                    <Input
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handleChange}
                        invalid={!!formError.email}
                    />
                    {formError.email && <div className="text-danger">{formError.email}</div>}
                </FormGroup>

                <FormGroup>
                    <Label>Password <span className="text-danger">*</span></Label>
                    <Input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        invalid={!!formError.password}
                    />
                    {formError.password && <div className="text-danger">{formError.password}</div>}
                </FormGroup>

                <FormGroup>
                    <Label>Role</Label>
                    <Input type="select" name="role" value={formData.role} onChange={handleChange}>
                        <option>User</option>
                        <option>Admin</option>
                    </Input>
                </FormGroup>

                <Button type="submit" color="success" className="w-100" disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </Button>

                <div className="text-center mt-3">
                    <Link to="/">Already have an account? Login</Link>
                </div>
            </Form>
        </div>
    );
};

export default Register;
