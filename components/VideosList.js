'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  Video, 
  Eye, 
  Calendar,
  Plus,
  ExternalLink,
  Trash2,
  Edit,
  Clock,
  Tag,
  Play
} from 'lucide-react'

export default function VideosList({ userId }) {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    try {
      const response = await fetch('/api/videos/list')
      const data = await response.json()
      
      if (data.success) {
        setVideos(data.videos)
      }
    } catch (error) {
      console.error('Error fetching videos:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDuration = (seconds) => {
    if (!seconds) return 'N/A'
    const minutes = Math.floor(seconds / 60)
    return `${minutes} min`
  }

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
            border: '3px solid #f59e0b',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          Loading videos...
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '32px'
      }}>
        <div>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: 'bold',
            color: '#e2e8f0',
            marginBottom: '8px'
          }}>
            My Videos
          </h1>
          <p style={{ fontSize: '16px', color: '#94a3b8' }}>
            {videos.length} {videos.length === 1 ? 'video' : 'videos'} uploaded
          </p>
        </div>
        
        <Link href="/dashboard/upload-video">
          <button className="btn-modern" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            color: 'white',
            boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)'
          }}>
            <Plus size={20} />
            Add Video
          </button>
        </Link>
      </div>

      {/* Videos Grid */}
      {videos.length === 0 ? (
        <div className="glass-card" style={{
          padding: '60px 40px',
          textAlign: 'center'
        }}>
          <Video size={64} color="#475569" style={{ margin: '0 auto 24px' }} />
          <h3 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#e2e8f0',
            marginBottom: '12px'
          }}>
            No videos yet
          </h3>
          <p style={{ 
            fontSize: '16px', 
            color: '#94a3b8',
            marginBottom: '24px'
          }}>
            Share your first video to help others grow!
          </p>
          <Link href="/dashboard/upload-video">
            <button className="btn-modern" style={{
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              color: 'white'
            }}>
              Upload Video
            </button>
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '24px'
        }}>
          {videos.map((video) => (
            <div key={video.id} className="glass-card neon-border" style={{
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Thumbnail or Placeholder */}
              {video.thumbnail ? (
                <div style={{
                  width: '100%',
                  height: '200px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  marginBottom: '16px',
                  background: `url(${video.thumbnail})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative',
                  cursor: 'pointer'
                }}>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      background: 'rgba(245, 158, 11, 0.9)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Play size={28} color="white" />
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{
                  width: '100%',
                  height: '200px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '64px',
                  position: 'relative'
                }}>
                  🎥
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    padding: '4px 10px',
                    background: 'rgba(0, 0, 0, 0.6)',
                    borderRadius: '4px',
                    fontSize: '12px',
                    color: 'white',
                    fontWeight: '600'
                  }}>
                    {formatDuration(video.duration)}
                  </div>
                </div>
              )}

              {/* Video Header */}
              <div style={{ marginBottom: '16px', flex: 1 }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'start',
                  justifyContent: 'space-between',
                  marginBottom: '12px'
                }}>
                  <h3 style={{ 
                    fontSize: '18px', 
                    fontWeight: 'bold',
                    color: '#e2e8f0',
                    flex: 1,
                    marginRight: '12px'
                  }}>
                    {video.title || 'Untitled Video'}
                  </h3>
                  
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{
                      padding: '6px',
                      background: 'rgba(245, 158, 11, 0.1)',
                      border: '1px solid rgba(245, 158, 11, 0.3)',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      color: '#f59e0b'
                    }}>
                      <Edit size={16} />
                    </button>
                    <button style={{
                      padding: '6px',
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      color: '#ef4444'
                    }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                {video.category && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '12px'
                  }}>
                    <Tag size={14} color="#f59e0b" />
                    <span style={{
                      fontSize: '12px',
                      padding: '4px 10px',
                      background: 'rgba(245, 158, 11, 0.1)',
                      border: '1px solid rgba(245, 158, 11, 0.3)',
                      borderRadius: '6px',
                      color: '#fbbf24'
                    }}>
                      {video.category}
                    </span>
                  </div>
                )}
                
                <p style={{ 
                  fontSize: '14px', 
                  color: '#94a3b8',
                  lineHeight: '1.6',
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {video.description || 'No description provided'}
                </p>
              </div>

              {/* Stats */}
              <div style={{
                display: 'flex',
                gap: '16px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(148, 163, 184, 0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Eye size={16} color="#94a3b8" />
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                    {video.views || 0}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={16} color="#94a3b8" />
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                    {formatDuration(video.duration)}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={16} color="#94a3b8" />
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                    {new Date(video.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Watch Link */}
              {video.videoUrl && (
                <a 
                  href={video.videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{
                    marginTop: '16px',
                    padding: '12px',
                    background: 'rgba(245, 158, 11, 0.1)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    color: '#f59e0b',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(245, 158, 11, 0.2)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(245, 158, 11, 0.1)'
                  }}
                >
                  <Play size={18} />
                  Watch Video
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}