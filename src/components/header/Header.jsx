import React, { useState } from 'react'
import { Container, Logo, LogoutBtn } from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const userData = useSelector((state) => state.auth.userdata)
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true,
      icon: "🏠"
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
      icon: "🔐"
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
      icon: "✍️"
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
      icon: "📚"
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
      icon: "✏️"
    },
  ]

  return (
    <header className="glass-effect sticky top-0 z-50 border-b border-white/20">
      <Container>
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Logo width="50px" />
            <span className="text-xl font-bold text-gradient group-hover:scale-105 transition-transform">
              BlogHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map(
              (item) =>
                item.active && (
                  <button
                    key={item.name}
                    onClick={() => navigate(item.slug)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg text-secondary-700 font-medium hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </button>
                )
            )}

            {/* User Profile */}
            {authStatus && userData && (
              <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-secondary-200">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {userData.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="text-sm font-medium text-secondary-700 hidden lg:block">
                    {userData.name || 'User'}
                  </span>
                </div>
                <LogoutBtn />
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-secondary-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-secondary-200 animate-slide-up">
            <div className="flex flex-col space-y-2">
              {navItems.map(
                (item) =>
                  item.active && (
                    <button
                      key={item.name}
                      onClick={() => {
                        navigate(item.slug)
                        setIsMobileMenuOpen(false)
                      }}
                      className="flex items-center space-x-3 px-4 py-3 rounded-lg text-secondary-700 font-medium hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
                    >
                      <span>{item.icon}</span>
                      <span>{item.name}</span>
                    </button>
                  )
              )}
              
              {authStatus && userData && (
                <div className="flex items-center justify-between px-4 py-3 border-t border-secondary-200 mt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {userData.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <span className="text-sm font-medium text-secondary-700">
                      {userData.name || 'User'}
                    </span>
                  </div>
                  <LogoutBtn />
                </div>
              )}
            </div>
          </div>
        )}
      </Container>
    </header>
  )
}

export default Header