import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux';

const AuthLayout = ({ children, authentication = true }) => {
    const navigate = useNavigate();
    const [loader, setLoader] = useState(true);
    const authStatus = useSelector((state) => state.auth.status);

    useEffect(() => {
        if (authentication && authStatus !== authentication) {
            navigate('/login')
        }
        else if (!authentication && authStatus !== authentication) {
            navigate('/blogHome')
        }
        // Only stop loading after the auth check + navigation decision is made
        setLoader(false);
    }, [navigate, authStatus, authentication])

    return (
        loader ? (
            <div style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)' }} className="flex justify-center items-center h-screen flex-col gap-4">
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: 14, height: 14, backgroundColor: 'var(--color-terracotta)', borderRadius: '50%' }} className="mm-pulse" />
                    <div style={{ width: 10, height: 10, backgroundColor: 'var(--color-mustard)', borderRadius: '50%' }} className="mm-pulse" />
                    <div style={{ width: 14, height: 14, backgroundColor: 'var(--color-sage)', borderRadius: '50%' }} className="mm-pulse" />
                </div>
                <p style={{ color: 'var(--color-charcoal)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '0.85rem' }}>
                    Loading…
                </p>
            </div>
        ) : <>{children}</>
    )
}

export default AuthLayout
