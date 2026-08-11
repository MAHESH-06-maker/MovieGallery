import React from "react";
import { Outlet } from "react-router-dom";
import { Footer, Header } from './components'

const BlogLayout = () => {
    return (
        <>
            <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)' }}>
                <Header />
                <main className="flex-1">
                    <Outlet />
                </main>
                <Footer />
            </div>

        </>
    )
}

export default BlogLayout;