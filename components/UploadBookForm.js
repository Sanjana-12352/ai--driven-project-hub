'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  BookOpen, 
  Upload,
  Sparkles, 
  CheckCircle2, 
  XCircle,
  Loader2,
  ArrowLeft,
  AlertCircle,
  FileText,
  User
} from 'lucide-react'

export default function UploadBookForm() {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    fileUrl: '',
    coverImage: '',
    category: ''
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
      const response = await fetch('/api/books/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload book')
      }

      setSuccess(true)
      setTimeout(() => {
        router.push('/dashboard/books')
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
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          padding: '40px'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px',
            marginBottom: '16px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #10b981, #059669)',
              padding: '16px',
              borderRadius: '12px',
              boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)'
            }}>
              <BookOpen size={32} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px', color: '#e2e8f0' }}>
                Upload a Book
              </h1>
              <p style={{ fontSize: '16px', color: '#94a3b8' }}>
                Share inspiring books that changed your mindset
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form */}
      <div className="glass-card" style={{ padding: '40px', marginBottom: '32px' }}>
        <form onSubmit={handleSubmit}>
          
          {/* Book Title */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Book Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="The 7 Habits of Highly Effective People"
              disabled={loading}
              style={{ width: '100%' }}
            />
          </div>

          {/* Author */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              <User size={18} style={{ display: 'inline', marginRight: '8px' }} />
              Author
            </label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({...formData, author: e.target.value})}
              placeholder="Stephen R. Covey"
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
              placeholder="What is this book about? How did it help you?"
              disabled={loading}
              rows={5}
              style={{ 
                width: '100%',
                resize: 'vertical',
                minHeight: '100px'
              }}
            />
          </div>

          {/* File URL */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Book File URL (PDF/eBook Link)
            </label>
            <input
              type="text"
              value={formData.fileUrl}
              onChange={(e) => setFormData({...formData, fileUrl: e.target.value})}
              placeholder="https://example.com/book.pdf or Google Drive link"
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
              Link to where users can access/download the book
            </p>
          </div>

          {/* Cover Image */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              color: '#e2e8f0'
            }}>
              Cover Image URL (Optional)
            </label>
            <input
              type="text"
              value={formData.coverImage}
              onChange={(e) => setFormData({...formData, coverImage: e.target.value})}
              placeholder="https://example.com/cover.jpg"
              disabled={loading}
              style={{ width: '100%' }}
            />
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
              <option value="Self-Help">Self-Help</option>
              <option value="Business">Business</option>
              <option value="Psychology">Psychology</option>
              <option value="Productivity">Productivity</option>
              <option value="Leadership">Leadership</option>
              <option value="Personal Development">Personal Development</option>
              <option value="Career">Career</option>
              <option value="Technology">Technology</option>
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
                Book uploaded successfully! Redirecting...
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
                background: 'linear-gradient(135deg, #10b981, #059669)'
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
                  Upload Book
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
                background: 'rgba(16, 185, 129, 0.1)',
                color: '#10b981',
                border: '1px solid rgba(16, 185, 129, 0.3)',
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
        background: 'rgba(16, 185, 129, 0.05)',
        border: '1px solid rgba(16, 185, 129, 0.2)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px',
          marginBottom: '16px'
        }}>
          <Sparkles size={24} color="#10b981" />
          <h3 style={{ 
            fontSize: '18px', 
            fontWeight: '600',
            color: '#e2e8f0'
          }}>
            Share Knowledge
          </h3>
        </div>

        <ul style={{ 
          fontSize: '14px', 
          color: '#94a3b8',
          lineHeight: '2',
          listStyle: 'none',
          padding: 0
        }}>
          <li>📚 Help others discover life-changing books</li>
          <li>💡 Share books that improved your mindset</li>
          <li>🎯 Inspire personal and professional growth</li>
          <li>🤝 Build a community of learners</li>
        </ul>
      </div>
    </div>
  )
}