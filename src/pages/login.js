import React, { useState, useRef } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/Constants';
import './Login.css';

const GOOGLE_CLIENT_ID = '497787448558-q2i2p8vqf63pmegovmoglntcp573grni.apps.googleusercontent.com';

const Login = () => {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const googleBtnRef = useRef(null);

  React.useEffect(() => {
    // Load Google Identity Services script
    if (!window.google && !document.getElementById('google-identity')) {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.id = 'google-identity';
      document.body.appendChild(script);
      script.onload = renderGoogleButton;
    } else {
      renderGoogleButton();
    }
    // eslint-disable-next-line
  }, []);

  const renderGoogleButton = () => {
    if (window.google && googleBtnRef.current && !googleBtnRef.current.hasChildNodes()) {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        shape: 'pill',
      });
    }
  };

  const handleGoogleResponse = async (response) => {
    setGoogleLoading(true);
    setError('');
    try {
      // Send credential to backend for verification
      const res = await fetch('https://blistbackend.aihelth.com/blistserver/auth/google.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: response.credential }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        // Optionally, use login context to set user/token
        navigate(ROUTES.DASHBOARD);
      } else {
        setError(data.message || 'Google login failed.');
      }
    } catch (err) {
      setError('Google login failed.');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    try {
      const result = await login(email, password);
      if (result.success) {
        navigate(ROUTES.DASHBOARD);
      } else {
        setError(result.error || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="background-shape shape-1"></div>
        <div className="background-shape shape-2"></div>
      </div>
      <Container className="login-container">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="login-content">
            <h1 className="login-title">Log in</h1>
            <div className="social-login-row">
              <div ref={googleBtnRef} style={{ flex: 1, minHeight: 40 }} />
              <Button className="social-btn facebook-btn ms-2" variant="primary" disabled>
                <FaFacebook className="me-2" /> Facebook
              </Button>
            </div>
            {googleLoading && (
              <div className="text-center my-2">
                <span>Signing in with Google...</span>
              </div>
            )}
            <div className="divider-row">
              <div className="divider" />
              <span className="divider-text">or</span>
              <div className="divider" />
            </div>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="loginEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder=""
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                />
              </Form.Group>
              <Form.Group className="mb-1" controlId="loginPassword">
                <Form.Label>Password</Form.Label>
                <div className="password-input-wrapper">
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder=""
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <span
                    className="password-toggle"
                    onClick={() => setShowPassword((v) => !v)}
                    tabIndex={0}
                    role="button"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
              </Form.Group>
              <div className="d-flex justify-content-end mb-3">
                <Link to="/forgot-password" className="forgot-link">
                  Forgot password?
                </Link>
              </div>
              {error && (
                <div className="alert alert-danger" style={{ marginBottom: 16 }}>
                  {error}
                </div>
              )}
              <Button
                variant="primary"
                type="submit"
                className="login-main-btn"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Log in'}
              </Button>
            </Form>
            <div className="login-links mt-4">
              <div className="text-center mb-2">
                <Link to="/cant-access" className="cant-access-link">
                  Can't Access Your Account?
                </Link>
              </div>
              <div className="text-center">
                Don't have an account?{' '}
                <Link to="/signup" className="signup-link">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
};

export default Login;
