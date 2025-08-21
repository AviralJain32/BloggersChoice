import React from 'react'

const Logo = ({ width = '100px', className = '' }) => {
  return (
    <svg 
      width={width} 
      height={width} 
      viewBox="0 0 100 100" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Circle */}
      <circle cx="50" cy="50" r="45" fill="url(#gradient)" stroke="url(#gradient2)" strokeWidth="2"/>
      
      {/* Book/Pages */}
      <rect x="30" y="25" width="40" height="50" rx="3" fill="white" opacity="0.9"/>
      <rect x="32" y="27" width="36" height="46" rx="2" fill="url(#gradient3)"/>
      
      {/* Text Lines */}
      <rect x="35" y="35" width="30" height="2" rx="1" fill="currentColor" opacity="0.7"/>
      <rect x="35" y="40" width="25" height="2" rx="1" fill="currentColor" opacity="0.5"/>
      <rect x="35" y="45" width="28" height="2" rx="1" fill="currentColor" opacity="0.6"/>
      <rect x="35" y="50" width="22" height="2" rx="1" fill="currentColor" opacity="0.4"/>
      <rect x="35" y="55" width="26" height="2" rx="1" fill="currentColor" opacity="0.5"/>
      
      {/* Pen */}
      <path d="M65 30 L75 20 L78 23 L68 33 Z" fill="url(#gradient4)"/>
      <rect x="75" y="20" width="2" height="8" rx="1" fill="url(#gradient4)"/>
      
      {/* Gradients */}
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6"/>
          <stop offset="100%" stopColor="#1D4ED8"/>
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA"/>
          <stop offset="100%" stopColor="#3B82F6"/>
        </linearGradient>
        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC"/>
          <stop offset="100%" stopColor="#E2E8F0"/>
        </linearGradient>
        <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EF4444"/>
          <stop offset="100%" stopColor="#DC2626"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

export default Logo
