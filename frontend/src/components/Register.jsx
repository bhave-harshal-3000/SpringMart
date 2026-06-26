import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Alert, Card } from "react-bootstrap";
import authAxios from "../authAxios";
import AppContext from "../Context/Context";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AppContext);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!formData.username || !formData.password) {
      setError("Please fill in all fields");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await authAxios.post("/register", {
        username: formData.username,
        password: formData.password,
      });

      setSuccess("Registration successful! Redirecting to login...");
      // Store JWT if backend returns token
      if (response.data.token) {
        login(response.data.token);
      }
      console.log("Registration response:", response.data);

      // Reset form
      setFormData({ username: "", password: "" });

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh", marginTop: "60px" }}>
      <Card className="border-0 shadow" style={{ width: "100%", maxWidth: "400px" }}>
        <Card.Body className="p-5">
          <div className="text-center mb-4">
            <h3 className="fw-bold mb-1">Create Account</h3>
            <p className="text-secondary" style={{ fontSize: '0.85rem' }}>Join SpringMart today and explore new products.</p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="form-label">Username</Form.Label>
              <Form.Control
                type="text"
                placeholder="Choose a username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                disabled={loading}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="form-label">Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password (min 6 characters)"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                disabled={loading}
              />
            </Form.Group>

            <Button
              variant="dark"
              type="submit"
              className="w-100 rounded-pill py-2 mb-3 fw-semibold"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Register"}
            </Button>
          </Form>

          <div className="text-center mt-3">
            <p className="mb-0" style={{ fontSize: '0.875rem' }}>
              Already have an account?{" "}
              <a href="/login" className="fw-semibold text-primary">
                Login here
              </a>
            </p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Register;
