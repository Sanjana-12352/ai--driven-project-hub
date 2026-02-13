'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  TrendingUp, 
  Flame,
  Eye,
  Download,
  Calendar,
  Users,
  BarChart3,
  ArrowUp,
  Star,
  Clock,
  FolderGit2,
  BookOpen,
  Video,
  ExternalLink
} from 'lucide-react'

export default function TrendingDashboard() {
  const [trendingData, setTrendingData] = useState({
    projects: [],
    books: [],
    videos: []
  })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    fetchTrendingData()
  }, [])

  const fetchTrendingData = async () => {
    try {
      const response = await fetch('/api/trending')
      const data = await response.json()
      
      if (data.success) {
        setTrendingData(data.data)
      }
    } catch (error) {
      console.error('Error fetching trending data:', error)
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'all', label: 'All', icon: Flame },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'books', label: 'Books', icon: BookOpen },
    { id: 'videos', label: 'Videos', icon: Video }
  ]

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: '400px'
      }}>
        <div style={{ 
          fontSize: '18px', 
          color: '#94a3b8',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            border: '3px solid #ef4444',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          Loading trending content...
        </div>
      </div>
    )
  }

  const allContent = [
    ...trendingData.projects.map(p => ({ ...p, type: 'project' })),
    ...trendingData.books.map(b => ({ ...b, type: 'book' })),
    ...trendingData.videos.map(v => ({ ...v, type: 'video' }))
  ].sort((a, b) => b.views - a.views).slice(0, 12)

  const contentToShow = activeTab === 'all' 
    ? allContent 
    : activeTab === 'projects' 
    ? trendingData.projects 
    : activeTab === 'books' 
    ? trendingData.books 
    : trendingData.videos

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div className="glass-card" style={{
        marginBottom: '32px',
        background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))',
        border: '1px solid rgba(239, 68, 68, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '15px',
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 25px rgba(239, 68, 68, 0.4)',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            <Flame size={32} color="white" />
          </div>
          <div>
            <h1 style={{ 
              fontSize: '28px', 
              fontWeight: 'bold',
              color: '#e2e8f0',
              marginBottom: '4px'
            }}>
              Trending Now
            </h1>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              Most popular projects, books, and videos this week
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
      }}>
        {[
          { 
            label: 'Total Views', 
            value: (trendingData.projects.reduce((sum, p) => sum + p.views, 0) +
                    trendingData.books.reduce((sum, b) => sum + b.views, 0) +
                    trendingData.videos.reduce((sum, v) => sum + v.views, 0)).toLocaleString(),
            icon: Eye, 
            color: '#3b82f6' 
          },
          { 
            label: 'Trending Projects', 
            value: trendingData.projects.length, 
            icon: FolderGit2, 
            color: '#8b5cf6' 
          },
          { 
            label: 'Popular Books', 
            value: trendingData.books.length, 
            icon: BookOpen, 
            color: '#10b981' 
          },
          { 
            label: 'Hot Videos', 
            value: trendingData.videos.length, 
            icon: Video, 
            color: '#f59e0b' 
          }
        ].map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="glass-card" style={{
              padding: '20px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: '-10px',
                right: '-10px',
                width: '80px',
                height: '80px',
                background: stat.color,
                borderRadius: '50%',
                opacity: 0.1,
                filter: 'blur(20px)'
              }} />
              
              <Icon size={24} color={stat.color} style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '4px' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                {stat.label}
              </div>
            </div>
          )
        })}
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{
          display: 'flex',
          gap: '12px',
          padding: '8px',
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '12px',
          border: '1px solid rgba(148, 163, 184, 0.2)'
        }}>
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1,
                  padding: '12px 20px',
                  background: activeTab === tab.id 
                    ? 'rgba(59, 130, 246, 0.2)' 
                    : 'transparent',
                  border: activeTab === tab.id 
                    ? '1px solid rgba(59, 130, 246, 0.4)' 
                    : '1px solid transparent',
                  borderRadius: '8px',
                  color: activeTab === tab.id ? '#60a5fa' : '#94a3b8',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.3s'
                }}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content Grid */}
      {contentToShow.length === 0 ? (
        <div className="glass-card" style={{
          padding: '60px 40px',
          textAlign: 'center'
        }}>
          <TrendingUp size={64} color="#475569" style={{ margin: '0 auto 24px' }} />
          <h3 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#e2e8f0',
            marginBottom: '12px'
          }}>
            No trending content yet
          </h3>
          <p style={{ 
            fontSize: '16px', 
            color: '#94a3b8'
          }}>
            Start uploading to see trending content here!
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {contentToShow.map((item, index) => {
            const isProject = item.type === 'project'
            const isBook = item.type === 'book'
            const isVideo = item.type === 'video'
            
            const icon = isProject ? FolderGit2 : isBook ? BookOpen : Video
            const color = isProject ? '#3b82f6' : isBook ? '#10b981' : '#f59e0b'
            const Icon = icon

            return (
              <div key={`${item.type}-${item.id}`} className="glass-card neon-border" style={{
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Trending Badge */}
                {index < 3 && (
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    padding: '6px 12px',
                    background: 'rgba(239, 68, 68, 0.2)',
                    border: '1px solid rgba(239, 68, 68, 0.4)',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#fca5a5',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    zIndex: 1
                  }}>
                    <Flame size={14} />
                    #{index + 1}
                  </div>
                )}

                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                  boxShadow: `0 4px 15px ${color}50`
                }}>
                  <Icon size={24} color="white" />
                </div>

                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold',
                  color: '#e2e8f0',
                  marginBottom: '8px'
                }}>
                  {item.title}
                </h3>

                <p style={{ 
                  fontSize: '14px', 
                  color: '#94a3b8',
                  lineHeight: '1.6',
                  marginBottom: '16px',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {item.description || 'No description available'}
                </p>

                {/* Stats */}
                <div style={{
                  display: 'flex',
                  gap: '16px',
                  marginBottom: '16px',
                  paddingTop: '12px',
                  borderTop: '1px solid rgba(148, 163, 184, 0.2)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Eye size={16} color="#94a3b8" />
                    <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '600' }}>
                      {item.views || 0}
                    </span>
                  </div>
                  {isProject && item.downloads && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Download size={16} color="#94a3b8" />
                      <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '600' }}>
                        {item.downloads}
                      </span>
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ArrowUp size={16} color="#10b981" />
                    <span style={{ fontSize: '13px', color: '#10b981', fontWeight: '600' }}>
                      Trending
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                {(isProject && item.githubUrl) || (isBook && item.fileUrl) || (isVideo && item.videoUrl) ? (
                  <a 
                    href={item.githubUrl || item.fileUrl || item.videoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: `${color}15`,
                      border: `1px solid ${color}30`,
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      color: color,
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: '600',
                      transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = `${color}25`
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = `${color}15`
                    }}
                  >
                    {isProject && 'View Project'}
                    {isBook && 'Read Book'}
                    {isVideo && 'Watch Video'}
                    <ExternalLink size={16} />
                  </a>
                ) : null}
              </div>
            )
          })}
        </div>
      )}

      {/* Pulse Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}} />
    </div>
  )
}