'use client'

import { SignOutButton } from '@clerk/nextjs'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Footer from './Footer'
import { 
  LayoutDashboard, 
  FolderGit2, 
  BookOpen, 
  Video, 
  TrendingUp,
  Bot,
  Search,
  Menu,
  X,
  Bell,
  Settings,
  LogOut,
  Lightbulb,
} from 'lucide-react'
import { useState } from 'react'
import { Shield } from 'lucide-react'

export default function DashboardLayout({ children, user }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  
  const navItems = [
  { name: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Projects', icon: FolderGit2, path: '/dashboard/projects' },
  { name: 'Books', icon: BookOpen, path: '/dashboard/books' },
  { name: 'Videos', icon: Video, path: '/dashboard/videos' },
  { name: 'Trending', icon: TrendingUp, path: '/dashboard/trending' },
  { name: 'AI Assistant', icon: Bot, path: '/dashboard/ai-chat' },
  { name: 'AI Suggestions', icon: Lightbulb, path: '/dashboard/ai-suggestions' }, 
  { name: 'Plagiarism Check', icon: Shield, path: '/dashboard/plagiarism-check' },// ← Add this
]
  
  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh',
      background: '#0f172a',
      position: 'relative'
    }} className="cyber-grid">
      
      {/* Top Navigation Bar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '70px',
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 30px',
        zIndex: 1000
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              padding: '10px',
              borderRadius: '8px',
              cursor: 'pointer',
              color: '#3b82f6',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <h1 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            PROJECT HUB
          </h1>
        </div>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '20px',
          flex: 1,
          maxWidth: '600px',
          margin: '0 40px'
        }}>
          <div style={{
            flex: 1,
            position: 'relative'
          }}>
            <Search 
              size={18} 
              color="#94a3b8"
              style={{
                position: 'absolute',
                left: '15px',
                top: '50%',
                transform: 'translateY(-50%)'
              }}
            />
            <input 
              type="text" 
              placeholder="Search anything..."
              style={{
                width: '100%',
                paddingLeft: '45px',
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '10px',
                height: '42px'
              }}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button style={{
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            padding: '10px',
            borderRadius: '8px',
            cursor: 'pointer',
            color: '#3b82f6',
            position: 'relative'
          }}>
            <Bell size={18} />
            <span style={{
              position: 'absolute',
              top: '5px',
              right: '5px',
              width: '8px',
              height: '8px',
              background: '#ef4444',
              borderRadius: '50%'
            }} />
          </button>
          
          <div style={{
            padding: '8px 16px',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '14px'
            }}>
              {user?.firstName?.[0] || 'U'}
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#e2e8f0' }}>
              {user?.firstName} {user?.lastName}
            </span>
          </div>
          
          <SignOutButton>
            <button style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              padding: '10px',
              borderRadius: '8px',
              cursor: 'pointer',
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center'
            }}>
              <LogOut size={18} />
            </button>
          </SignOutButton>
        </div>
      </nav>
      
      {/* Side Navigation */}
      <aside style={{
        width: sidebarOpen ? '260px' : '80px',
        position: 'fixed',
        left: 0,
        top: '70px',
        bottom: 0,
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(10px)',
        borderRight: '1px solid rgba(59, 130, 246, 0.2)',
        padding: '30px 20px',
        transition: 'width 0.3s ease',
        overflowX: 'hidden',
        zIndex: 999
      }}>
        <nav>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.path
            
            return (
              <Link key={item.path} href={item.path}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                  padding: '14px 16px',
                  marginBottom: '8px',
                  borderRadius: '10px',
                  background: isActive ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent',
                  color: isActive ? '#3b82f6' : '#94a3b8',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap'
                }}
                onMouseOver={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(59, 130, 246, 0.08)'
                    e.currentTarget.style.color = '#60a5fa'
                  }
                }}
                onMouseOut={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.color = '#94a3b8'
                  }
                }}
                >
                  <Icon size={20} />
                  {sidebarOpen && (
                    <span style={{ fontSize: '15px', fontWeight: '500' }}>
                      {item.name}
                    </span>
                  )}
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '3px',
                      background: 'linear-gradient(180deg, #3b82f6, #8b5cf6)',
                      borderRadius: '0 3px 3px 0'
                    }} />
                  )}
                </div>
              </Link>
            )
          })}
        </nav>
        
        {sidebarOpen && (
          <div style={{ 
            marginTop: '30px', 
            padding: '20px', 
            background: 'rgba(59, 130, 246, 0.08)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <p style={{ fontSize: '13px', marginBottom: '8px', fontWeight: '600', color: '#3b82f6' }}>
              💡 Quick Tip
            </p>
            <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: '1.6' }}>
              Use AI features to analyze your code and get instant feedback!
            </p>
          </div>
        )}
      </aside>
      
      {/* Main Content */}
      <main style={{
        marginLeft: sidebarOpen ? '260px' : '80px',
        marginTop: '70px',
        flex: 1,
        padding: '30px',
        transition: 'margin-left 0.3s ease',
        minHeight: 'calc(100vh - 70px)'
      }}>
        {children}
        <Footer></Footer>
      </main>
    </div>
  )
}