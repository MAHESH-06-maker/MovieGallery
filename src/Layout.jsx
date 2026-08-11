import React from 'react'
import { Navbar } from './components'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <div className='min-h-screen flex flex-col' style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)' }}>
            <Navbar />
            <main className='flex-1 flex flex-col'>
                <Outlet />
            </main>
        </div>

    )
}

export default Layout
