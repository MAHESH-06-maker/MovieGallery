import React from 'react'
import { useDispatch } from 'react-redux'
import { logout } from '../../store/authSlice'
import authService from '../../appwrite/auth';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const LogoutHandler = () => {
    authService.logout().
      then(() => {
        dispatch(logout())
      })
    navigate('/');

  }
  return (

    <div>
      <button
        onClick={LogoutHandler}
        style={{
          backgroundColor: 'var(--color-terracotta)',
          color: 'var(--color-cream)',
          fontFamily: 'var(--font-main)',
          fontWeight: 700,
          fontSize: '0.78rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          padding: '0.4rem 1rem',
          border: '2px solid var(--color-terracotta)',
          cursor: 'pointer',
          transition: 'all 0.2s',
          display: 'inline-block',
          position: 'relative',
          overflow: 'hidden',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = 'var(--color-terracotta-dark)';
          e.currentTarget.style.borderColor = 'var(--color-terracotta-dark)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = 'var(--color-terracotta)';
          e.currentTarget.style.borderColor = 'var(--color-terracotta)';
        }}
      >
        LogoutButton
      </button>
    </div>
  )
}

export default LogoutButton