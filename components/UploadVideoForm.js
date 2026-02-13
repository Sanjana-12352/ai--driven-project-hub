'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Video, 
  Upload,
  Sparkles, 
  CheckCircle2, 
  XCircle,
  Loader2,
  ArrowLeft,
  AlertCircle,
  FileText,
  Clock
} from 'lucide-react'

export default function UploadVideoForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    thumbnail: '',
    category: '',
    duration: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const response = await fetch('/api/videos/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          duration: formData.duration ? parseInt(formData.duration) * 60 : null // Convert minutes to seconds
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload video')
      }

      setSuccess(true)
      setTimeout(() => {
        router.push('/dashboard/videos')
      }, 2000)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ 
      maxWidth: '900px', 
      margin: '0 auto',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <button
          onClick={() => router.push('/dashboard')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: 'none',
            color: '#3b82f6',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '16px',
            padding: '8px 0'
          }}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>
        
        <div className="glass-card" style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1))',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          padding: '40px'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px',
            marginBottom: '16px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              padding: '16px',
              borderRadius: '12px',
              boxShadow: '0 8px 25px rgba(245, 158, 11, 0.3)'
            }}>
              <Video size={32} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px', color: '#e2e8f0' }}>
                Upload a Video
              </h1>
              <p style={{ fontSize: '16px', color: '#94a3b8' }}>
                Share career guidance and educational content
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form */}
      <div className="glass-card" style={{ padding: '40px', marginBottom: '32px' }}>
        <form onSubmit={handleSubmit}>
          
          {/* Video Title */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Video Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="How to Land Your Dream Job"
              disabled={loading}
              style={{ width: '100%' }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              <FileText size={18} style={{ display: 'inline', marginRight: '8px' }} />
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="What will viewers learn from this video?"
              disabled={loading}
              rows={5}
              style={{ 
                width: '100%',
                resize: 'vertical',
                minHeight: '100px'
              }}
            />
          </div>

          {/* Video URL */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Video URL
            </label>
            <input
              type="text"
              value={formData.videoUrl}
              onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
              placeholder="https://youtube.com/watch?v=... or video file link"
              disabled={loading}
              style={{ width: '100%' }}
            />
            <p style={{ 
              color: '#94a3b8', 
              fontSize: '13px',
              marginTop: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <AlertCircle size={14} />
              YouTube, Vimeo, or direct video file link
            </p>
          </div>

          {/* Thumbnail */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Thumbnail URL (Optional)
            </label>
            <input
              type="text"
              value={formData.thumbnail}
              onChange={(e) => setFormData({...formData, thumbnail: e.target.value})}
              placeholder="https://example.com/thumbnail.jpg"
              disabled={loading}
              style={{ width: '100%' }}
            />
          </div>

          {/* Duration */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              <Clock size={18} style={{ display: 'inline', marginRight: '8px' }} />
              Duration (minutes)
            </label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({...formData, duration: e.target.value})}
              placeholder="15"
              disabled={loading}
              style={{ width: '100%' }}
            />
            <p style={{ 
              color: '#94a3b8', 
              fontSize: '13px',
              marginTop: '8px'
            }}>
              Approximate video length in minutes
            </p>
          </div>

          {/* Category */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              disabled={loading}
              style={{ 
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid #334155',
                color: '#e2e8f0',
                borderRadius: '10px',
                fontSize: '15px'
              }}
            >
              <option value="">Select a category</option>
              <option value="Career Advice">Career Advice</option>
              <option value="Interview Tips">Interview Tips</option>
              <option value="Resume Building">Resume Building</option>
              <option value="Skill Development">Skill Development</option>
              <option value="Programming">Programming</option>
              <option value="Web Development">Web Development</option>
              <option value="Data Science">Data Science</option>
              <option value="Design">Design</option>
              <option value="Marketing">Marketing</option>
              <option value="Entrepreneurship">Entrepreneurship</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              padding: '16px 20px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '12px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <XCircle size={20} color="#ef4444" />
              <span style={{ color: '#fca5a5', fontSize: '14px', fontWeight: '500' }}>
                {error}
              </span>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div style={{
              padding: '16px 20px',
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '12px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <CheckCircle2 size={20} color="#10b981" />
              <span style={{ color: '#6ee7b7', fontSize: '14px', fontWeight: '500' }}>
                Video uploaded successfully! Redirecting...
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '16px',
            paddingTop: '12px'
          }}>
            <button
              type="submit"
              disabled={loading || success}
              className="btn-modern btn-primary"
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                opacity: loading || success ? 0.6 : 1,
                cursor: loading || success ? 'not-allowed' : 'pointer',
                background: 'linear-gradient(135deg, #f59e0b, #d97706)'
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
                  Uploading...
                </>
              ) : success ? (
                <>
                  <CheckCircle2 size={20} />
                  Uploaded!
                </>
              ) : (
                <>
                  <Upload size={20} />
                  Upload Video
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => router.push('/dashboard')}
              disabled={loading}
              style={{
                padding: '12px 28px',
                fontSize: '15px',
                fontWeight: '600',
                background: 'rgba(245, 158, 11, 0.1)',
                color: '#f59e0b',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: '10px',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                opacity: loading ? 0.5 : 1
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Info Card */}
      <div className="glass-card" style={{
        background: 'rgba(245, 158, 11, 0.05)',
        border: '1px solid rgba(245, 158, 11, 0.2)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px',
          marginBottom: '16px'
        }}>
          <Sparkles size={24} color="#f59e0b" />
          <h3 style={{ 
            fontSize: '18px', 
            fontWeight: '600',
            color: '#e2e8f0'
          }}>
            Help Others Grow
          </h3>
        </div>

        <ul style={{ 
          fontSize: '14px', 
          color: '#94a3b8',
          lineHeight: '2',
          listStyle: 'none',
          padding: 0
        }}>
          <li>🎯 Share valuable career guidance</li>
          <li>💼 Help others navigate their career path</li>
          <li>🚀 Teach new skills and technologies</li>
          <li>🌟 Inspire the next generation of developers</li>
        </ul>
      </div>
    </div>
  )
}