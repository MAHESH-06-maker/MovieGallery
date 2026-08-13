import React, { useState } from 'react'
import authService from '../../appwrite/auth.js'
import { login as authLogin } from '../../store/authSlice.js'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useForm } from "react-hook-form"
import Input from "../Input";
import Button from "../Button/Button";
import Logo from "../Logo";
import { FaEye, FaEyeSlash } from 'react-icons/fa'

const Login = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  // 1. Destructure formState: { errors } to capture field-level validation errors
  const { register, handleSubmit, formState: { errors } } = useForm();

  const login = async (data) => {
    setError("");
    try {
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) {
          dispatch(authLogin({ userData }));
        }
        navigate('/blogHome');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem', position: 'relative', overflow: 'hidden' }}
    >
      {/* Geometric BG accents */}
      <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', backgroundColor: 'var(--color-terracotta)', opacity: 0.07, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, backgroundColor: 'var(--color-mustard)', opacity: 0.07, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '40%', left: 30, width: 6, height: 80, backgroundColor: 'var(--color-sage)', opacity: 0.3, pointerEvents: 'none' }} />

      <div
        style={{
          width: '100%', maxWidth: 480,
          backgroundColor: 'var(--color-cream-dark)',
          border: '2px solid var(--color-cream-border)',
          padding: '2.5rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Grain */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E\")", backgroundSize: '200px 200px', opacity: 0.4 }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Logo */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            {/* Wrapped in a dark pill to make the logo visible on cream */}
            <div style={{ backgroundColor: 'var(--color-charcoal)', padding: '0.5rem 1.2rem', display: 'inline-flex' }}>
              <Logo width="100px" />
            </div>
          </div>

          {/* Header */}
          <h2 style={{ fontFamily: 'var(--font-main)', fontWeight: 800, fontSize: '1.5rem', textAlign: 'center', color: 'var(--color-charcoal)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 0.5rem' }}>
            Sign in to your account
          </h2>
          <p style={{ fontFamily: 'var(--font-main)', textAlign: 'center', fontSize: '0.88rem', color: 'var(--color-warm-gray)', margin: '0 0 1.5rem' }}>
            Don&apos;t have an account?&nbsp;
            <Link
              to="/signup"
              style={{ fontWeight: 700, color: 'var(--color-terracotta)', textDecoration: 'none', borderBottom: '1px solid var(--color-terracotta)', transition: 'opacity 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Sign Up
            </Link>
          </p>

          {/* Divider */}
          <div style={{ height: 2, backgroundColor: 'var(--color-cream-border)', marginBottom: '1.5rem' }} />

          {/* Global Auth Error (from Appwrite) */}
          {error && (
            <div style={{ padding: '0.75rem 1rem', backgroundColor: 'rgba(217,80,48,0.08)', border: '2px solid var(--color-terracotta)', color: 'var(--color-terracotta)', fontSize: '0.88rem', textAlign: 'center', marginBottom: '1.25rem', fontFamily: 'var(--font-main)', fontWeight: 600 }}>
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit(login)}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Email Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-charcoal)' }}>
                  Email Address
                </label>
                <Input
                  style={{
                    width: '100%', backgroundColor: 'var(--color-cream)', border: '2px solid var(--color-cream-border)',
                    color: 'var(--color-charcoal)', fontFamily: 'var(--font-main)', fontSize: '0.95rem',
                    padding: '0.7rem 1rem', outline: 'none', transition: 'border-color 0.2s',
                  }}
                  placeholder="Enter your email"
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    validate: {
                      matchPattern: (value) =>
                        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                        "Email address must be a valid address",
                    },
                  })}
                />
                {errors.email && (
                  <p style={{ color: 'var(--color-terracotta)', fontSize: '0.82rem', fontFamily: 'var(--font-main)', fontWeight: 600, margin: 0 }}>{errors.email.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label
                  style={{
                    fontFamily: 'var(--font-main)',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--color-charcoal)'
                  }}
                >
                  Password
                </label>

                {/* Password input + eye button */}
                <div style={{ position: 'relative', width: '100%' }}>

                  <Input
                    style={{
                      width: '100%',
                      backgroundColor: 'var(--color-cream)',
                      border: '2px solid var(--color-cream-border)',
                      color: 'var(--color-charcoal)',
                      fontFamily: 'var(--font-main)',
                      fontSize: '0.95rem',
                      padding: '0.7rem 3rem 0.7rem 1rem',
                      outline: 'none',
                      transition: 'border-color 0.2s',
                    }}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />

                  {/* Eye Button */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      border: 'none',
                      background: 'transparent',
                      padding: '4px',
                      cursor: 'pointer',
                      color: 'var(--color-warm-gray)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
                  </button>

                </div>

                {errors.password && (
                  <p
                    style={{
                      color: 'var(--color-terracotta)',
                      fontSize: '0.82rem',
                      fontFamily: 'var(--font-main)',
                      fontWeight: 600,
                      margin: 0
                    }}
                  >
                    {errors.password.message}
                  </p>
                )}
              </div>


              {/* Submit Button */}
              <Button
                type="submit"
                style={{
                  width: '100%', padding: '0.85rem 1.5rem',
                  backgroundColor: 'var(--color-terracotta)', color: 'var(--color-cream)',
                  fontFamily: 'var(--font-main)', fontWeight: 800, fontSize: '0.88rem',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  border: '2px solid var(--color-terracotta)', cursor: 'pointer',
                  transition: 'background-color 0.2s',
                  marginTop: '0.5rem',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--color-terracotta-dark)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'var(--color-terracotta)'}
              >
                Sign in
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;