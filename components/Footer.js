'use client'

import { 
  Heart, 
  Github, 
  Linkedin, 
  Twitter,
  Mail,
  Code,
  Sparkles
} from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      marginTop: '80px',
      borderTop: '1px solid rgba(148, 163, 184, 0.2)',
      background: 'rgba(15, 23, 42, 0.5)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '40px 24px'
      }}>
        {/* Top Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          {/* Brand */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '16px'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Code size={22} color="white" />
              </div>
              <span style={{
                fontSize: '24px',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Project Hub
              </span>
            </div>
            <p style={{
              fontSize: '14px',
              color: '#94a3b8',
              lineHeight: '1.7',
              maxWidth: '300px'
            }}>
              Empowering developers to share, learn, and grow together with AI-powered insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '700',
              color: '#e2e8f0',
              marginBottom: '16px'
            }}>
              Quick Links
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}>
              <a href="/dashboard/projects" style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'none' }}>Projects</a>
              <a href="/dashboard/books" style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'none' }}>Books</a>
              <a href="/dashboard/videos" style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'none' }}>Videos</a>
              <a href="/dashboard/trending" style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'none' }}>Trending</a>
            </div>
          </div>

          {/* AI Features */}
          <div>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '700',
              color: '#e2e8f0',
              marginBottom: '16px'
            }}>
              AI Features
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}>
              <a href="/dashboard/ai-chat" style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} />
                AI Chatbot
              </a>
              <a href="/dashboard/ai-suggestions" style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} />
                Project Suggestions
              </a>
              <a href="/dashboard/plagiarism-check" style={{ fontSize: '14px', color: '#94a3b8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} />
                Plagiarism Check
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '700',
              color: '#e2e8f0',
              marginBottom: '16px'
            }}>
              Connect
            </h3>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(148, 163, 184, 0.1)', border: '1px solid rgba(148, 163, 184, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Github size={18} color="#94a3b8" />
              </a>
              <a href="#" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(148, 163, 184, 0.1)', border: '1px solid rgba(148, 163, 184, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Linkedin size={18} color="#94a3b8" />
              </a>
              <a href="#" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(148, 163, 184, 0.1)', border: '1px solid rgba(148, 163, 184, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Twitter size={18} color="#94a3b8" />
              </a>
              <a href="#" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(148, 163, 184, 0.1)', border: '1px solid rgba(148, 163, 184, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mail size={18} color="#94a3b8" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{
          paddingTop: '32px',
          borderTop: '1px solid rgba(148, 163, 184, 0.2)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          {/* Copyright */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            color: '#94a3b8'
          }}>
            <span>© 2026 Project Hub. Made with</span>
            <Heart size={16} color="#ef4444" fill="#ef4444" />
            <span>by</span>
            <span style={{
              fontWeight: '700',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              DUVVURI SANJANA REDDY
            </span>
          </div>

          {/* Version */}
          <div style={{
            padding: '6px 16px',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            color: '#60a5fa'
          }}>
            v1.0.0
          </div>
        </div>
      </div>
    </footer>
  )
}