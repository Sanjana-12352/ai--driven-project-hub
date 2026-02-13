'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Upload, 
  Github, 
  Sparkles, 
  CheckCircle2, 
  XCircle,
  Loader2,
  ArrowLeft,
  AlertCircle,
  FileText
} from 'lucide-react'

export default function UploadProjectForm() {
  const [formData, setFormData] = useState({
    title: '',
    githubUrl: '',
    description: '',
    techStack: ''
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
      const response = await fetch('/api/projects/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          githubUrl: formData.githubUrl,
          description: formData.description,
          techStack: formData.techStack.split(',').map(t => t.trim()).filter(t => t)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload project')
      }

      setSuccess(true)
      setTimeout(() => {
        router.push('/dashboard/projects')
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
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          padding: '40px'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px',
            marginBottom: '16px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              padding: '16px',
              borderRadius: '12px',
              boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)'
            }}>
              <Upload size={32} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px', color: '#e2e8f0' }}>
                Upload Your Project
              </h1>
              <p style={{ fontSize: '16px', color: '#94a3b8' }}>
                Share your work with the community
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form */}
      <div className="glass-card" style={{ padding: '40px', marginBottom: '32px' }}>
        <form onSubmit={handleSubmit}>
          
          {/* Project Title */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Project Title *
            </label>
            <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            placeholder="My Awesome Project"
            disabled={loading}
            style={{ width: '100%' }}
            />
          </div>

          {/* GitHub URL */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              <Github size={18} style={{ display: 'inline', marginRight: '8px' }} />
              GitHub Repository URL *
            </label>
            <input
              type="url"
              value={formData.githubUrl}
              onChange={(e) => setFormData({...formData, githubUrl: e.target.value})}
              placeholder="https://github.com/username/repository"
              required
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
              This link will be clickable for others to view your code
            </p>
          </div>

          {/* Project Description */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              <FileText size={18} style={{ display: 'inline', marginRight: '8px' }} />
              Project Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Describe what your project does, its features, and what problem it solves..."
              required
              disabled={loading}
              rows={6}
              style={{ 
                width: '100%',
                resize: 'vertical',
                minHeight: '120px'
              }}
            />
            <p style={{ 
              color: '#94a3b8', 
              fontSize: '13px',
              marginTop: '8px'
            }}>
              Be detailed! This helps others understand your project better.
            </p>
          </div>

          {/* Tech Stack */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Tech Stack (Optional)
            </label>
            <input
              type="text"
              value={formData.techStack}
              onChange={(e) => setFormData({...formData, techStack: e.target.value})}
              placeholder="React, Node.js, MongoDB, Express"
              disabled={loading}
              style={{ width: '100%' }}
            />
            <p style={{ 
              color: '#94a3b8', 
              fontSize: '13px',
              marginTop: '8px'
            }}>
              Separate technologies with commas (e.g., React, Node.js, MongoDB)
            </p>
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
                Project uploaded successfully! Redirecting...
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
                cursor: loading || success ? 'not-allowed' : 'pointer'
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
                  Upload Project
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
                background: 'rgba(59, 130, 246, 0.1)',
                color: '#3b82f6',
                border: '1px solid rgba(59, 130, 246, 0.3)',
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
        background: 'rgba(59, 130, 246, 0.05)',
        border: '1px solid rgba(59, 130, 246, 0.2)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px',
          marginBottom: '16px'
        }}>
          <Sparkles size={24} color="#3b82f6" />
          <h3 style={{ 
            fontSize: '18px', 
            fontWeight: '600',
            color: '#e2e8f0'
          }}>
            What happens after upload?
          </h3>
        </div>

        <ul style={{ 
          fontSize: '14px', 
          color: '#94a3b8',
          lineHeight: '2',
          listStyle: 'none',
          padding: 0
        }}>
          <li>✅ Your project will be visible to all users</li>
          <li>🔗 GitHub link will be clickable for source code access</li>
          <li>📊 Track views and engagement on your project</li>
          <li>🤖 Get AI-powered project suggestions based on your work</li>
          <li>💬 Users can interact with AI chatbot about your project</li>
        </ul>
      </div>
    </div>
  )
}