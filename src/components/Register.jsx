import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Register.css';

function Register() {
  const { register, sendOtp } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1 = form, 2 = OTP verification
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(0);
  const otpRefs = useRef([]);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Countdown timer for resend OTP
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Step 1: Submit registration form → send OTP
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setError('');
    setLoading(true);

    const result = await sendOtp(formData.email);

    setLoading(false);

    if (result.success) {
      setStep(2);
      // If email was sent, show normal message; otherwise auto-fill OTP
      if (result.data.email_sent) {
        setSuccessMsg(`A verification code has been sent to ${formData.email}`);
      } else if (result.data.otp) {
        // Auto-fill OTP for development (email not configured)
        const otpDigits = result.data.otp.split('');
        setOtpValues(otpDigits);
        setSuccessMsg(`Code auto-filled (email not configured). Click "Verify & Register" to continue.`);
      }
      setCountdown(60);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } else {
      setError(result.message || "Failed to send OTP");
    }
  };

  // Handle OTP input changes
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otpValues];
    newOtp[index] = value.slice(-1); // Only keep last character
    setOtpValues(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    // Move back on backspace
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pastedData.length === 6) {
      const newOtp = pastedData.split('');
      setOtpValues(newOtp);
      otpRefs.current[5]?.focus();
    }
  };

  // Step 2: Submit OTP → complete registration
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    const otp = otpValues.join('');

    if (otp.length !== 6) {
      setError("Please enter all 6 digits");
      return;
    }

    setError('');
    setSuccessMsg('');
    setLoading(true);

    const result = await register(formData.username, formData.email, formData.password, otp);

    setLoading(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message || "Registration failed");
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    setError('');
    setSuccessMsg('');
    setLoading(true);

    const result = await sendOtp(formData.email);

    setLoading(false);

    if (result.success) {
      if (result.data.email_sent) {
        setOtpValues(['', '', '', '', '', '']);
        setSuccessMsg('A new verification code has been sent!');
      } else if (result.data.otp) {
        const otpDigits = result.data.otp.split('');
        setOtpValues(otpDigits);
        setSuccessMsg('Code auto-filled (email not configured).');
      }
      setCountdown(60);
      otpRefs.current[0]?.focus();
    } else {
      setError(result.message || "Failed to resend OTP");
    }
  };

  return (
    <div className="auth-container">
      {/* Step Indicator */}
      <div className="step-indicator">
        <div className={`step-dot ${step >= 1 ? 'active' : ''}`}>
          <span>1</span>
        </div>
        <div className="step-line">
          <div className={`step-line-fill ${step >= 2 ? 'filled' : ''}`}></div>
        </div>
        <div className={`step-dot ${step >= 2 ? 'active' : ''}`}>
          <span>2</span>
        </div>
      </div>

      <h2 className="auth-title">{step === 1 ? 'Register' : 'Verify Email'}</h2>

      {error && <div className="auth-error">{error}</div>}
      {successMsg && <div className="auth-success">{successMsg}</div>}

      {step === 1 ? (
        /* Step 1: Registration Form */
        <form onSubmit={handleFormSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Enter your username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password" className="form-label">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Minimum 6 characters"
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">Confirm Password:</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Re-enter your password"
            />
          </div>
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Sending Code...' : 'Continue'}
          </button>
        </form>
      ) : (
        /* Step 2: OTP Verification */
        <form onSubmit={handleOtpSubmit} className="auth-form">
          <p className="otp-instruction">
            Enter the 6-digit code sent to<br />
            <strong>{formData.email}</strong>
          </p>

          <div className="otp-inputs" onPaste={handleOtpPaste}>
            {otpValues.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (otpRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                className="otp-box"
                autoFocus={index === 0}
              />
            ))}
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify & Register'}
          </button>

          <div className="otp-footer">
            {countdown > 0 ? (
              <p className="otp-timer">
                Resend code in <span className="timer-value">{countdown}s</span>
              </p>
            ) : (
              <button
                type="button"
                className="resend-button"
                onClick={handleResendOtp}
                disabled={loading}
              >
                Resend Code
              </button>
            )}
            <button
              type="button"
              className="back-button"
              onClick={() => { setStep(1); setError(''); setSuccessMsg(''); }}
            >
              ← Back to form
            </button>
          </div>
        </form>
      )}

      <p className="auth-footer">
        Already have an account?
        <Link to="/login" className="auth-link">Login here</Link>
      </p>
    </div>
  );
}

export default Register;