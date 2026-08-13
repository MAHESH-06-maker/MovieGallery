import { useState } from 'react'
import { FaBars, FaTimes } from "react-icons/fa";
import { useSelector } from 'react-redux'
import Container from '../Container/Container'
import Logo from '../Logo'
import LogoutButton from '../Button/LogoutButton'
import { useNavigate } from 'react-router-dom'

// we are using this haeder to display the logout button to logged in user 
// and show login button to logged out user 
// and to store that login and logout state we are using redux toolkit and appwrite service

const Header = () => {

  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navItems = [
    {
      name: 'Home',
      // Guests should return to the public movie-gallery home page. The blog
      // home remains the destination for signed-in users.
      slug: "/",
      active: true
    },
    {
      name: 'All Post',
      // Guests should return to the public movie-gallery home page. The blog
      // home remains the destination for signed-in users.
      slug: authStatus ? "/blogHome" : "/",
      active: true
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
      // if user is not loggedin then show login button 
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
      // if user is not loggedin then show Signup button 

    },
    {
      name: "My Posts",
      slug: "/allPost",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/addPost",
      active: authStatus,
    },
  ]

  return (
    <header
      style={{
        backgroundColor: 'var(--color-charcoal)',
        borderBottom: '3px solid var(--color-terracotta)',
        fontFamily: 'var(--font-main)',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="py-3 shadow"
    >
      {/* Grain overlay */}
      <div
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E\")",
          backgroundSize: '200px 200px', opacity: 0.5
        }}
      />
      <div className="relative z-10">
        <Container>
          <nav className='flex items-center justify-between'>
            <div className='mr-4'>
              <Logo width='70px' />
            </div>

            {/* Desktop Menu */}
            <ul className='hidden md:flex ml-auto items-center gap-1'>
              {navItems.map((item) =>
                item.active ? (
                  <li key={item.name}>
                    <button
                      onClick={() => { navigate(item.slug); closeMenu(); }}
                      style={{
                        color: 'var(--color-cream)',
                        fontFamily: 'var(--font-main)',
                        fontWeight: 700,
                        fontSize: '0.78rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        padding: '0.4rem 1rem',
                        border: '1px solid transparent',
                        background: 'transparent',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.color = 'var(--color-mustard)';
                        e.currentTarget.style.borderColor = 'var(--color-mustard)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.color = 'var(--color-cream)';
                        e.currentTarget.style.borderColor = 'transparent';
                      }}
                    >{item.name}</button>
                  </li>
                ) : null
              )}
              {authStatus && (
                <li>
                  <LogoutButton />
                </li>
              )}
            </ul>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-xl focus:outline-none z-50 transition ml-auto"
              style={{ color: 'var(--color-cream)' }}
              onClick={toggleMenu}
              aria-label="Toggle Menu"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </nav>
        </Container>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden relative w-full transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-96 py-2 opacity-100" : "max-h-0 py-0 opacity-0 pointer-events-none"}`}
        style={{ backgroundColor: 'var(--color-charcoal)', borderTop: '1px solid rgba(255,255,255,0.1)', zIndex: 40 }}
      >
        <Container>
          <ul className='flex flex-col gap-2 pb-3 pt-2'>
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => { navigate(item.slug); closeMenu(); }}
                    className="w-full text-left"
                    style={{
                      color: 'var(--color-cream)',
                      fontFamily: 'var(--font-main)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '0.6rem 1rem',
                      borderLeft: '4px solid transparent',
                      background: 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.color = 'var(--color-mustard)';
                      e.currentTarget.style.borderLeftColor = 'var(--color-mustard)';
                      e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.color = 'var(--color-cream)';
                      e.currentTarget.style.borderLeftColor = 'transparent';
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >{item.name}</button>
                </li>
              ) : null
            )}
            {authStatus && (
              <li className="pt-2 border-t border-white/10 px-4">
                <LogoutButton />
              </li>
            )}
          </ul>
        </Container>
      </div>
    </header>
  )
}

export default Header
