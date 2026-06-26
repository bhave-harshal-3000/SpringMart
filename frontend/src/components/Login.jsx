import React, { useState, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Form, Button, Alert, Card } from "react-bootstrap";
import authAxios from "../authAxios";
import AppContext from "../Context/Context";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AppContext);

  useEffect(() => {
    if (new URLSearchParams(location.search).get("expired") === "1") {
      setError("Session expired. Please login again.");
    }
  }, [location.search]);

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

    setLoading(true);

    try {
      const response = await authAxios.post("/login", {
        username: formData.username,
        password: formData.password,
      });

      setSuccess("Login successful!");
      // Store JWT and update authentication state in Context
      login(response.data.token);
      console.log("User authenticated, token stored");

      // Reset form
      setFormData({ username: "", password: "" });

      // Optional: Redirect to home after 2 seconds
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh", marginTop: "60px" }}>
      <Card className="border-0 shadow" style={{ width: "100%", maxWidth: "400px" }}>
        <Card.Body className="p-5">
          <div className="text-center mb-4">
            <h3 className="fw-bold mb-1">Sign In</h3>
            <p className="text-secondary" style={{ fontSize: '0.85rem' }}>Welcome back! Enter your credentials.</p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="form-label">Username</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your username"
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
                placeholder="Enter your password"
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
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </Form>

          <div className="text-center mt-3">
            <p className="mb-0" style={{ fontSize: '0.875rem' }}>
              Don't have an account?{" "}
              <a href="/register" className="fw-semibold text-primary">
                Register here
              </a>
            </p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;
