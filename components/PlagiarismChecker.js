'use client'

import { useState } from 'react'
import { 
  Shield, 
  Search,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Loader2,
  FileText,
  BarChart3
} from 'lucide-react'

export default function PlagiarismChecker({ userId }) {
  const [projectUrl, setProjectUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleCheck = async () => {
    if (!projectUrl.trim()) return
    
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/ai/plagiarism', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectUrl })
      })

      const data = await response.json()

      if (data.success) {
        setResult(data.result)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score) => {
    if (score < 30) return '#10b981' // Green - Original
    if (score < 60) return '#f59e0b' // Yellow - Moderate
    return '#ef4444' // Red - High similarity
  }

  const getScoreLabel = (score) => {
    if (score < 30) return 'Original Content'
    if (score < 60) return 'Moderate Similarity'
    return 'High Similarity'
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header */}
      <div className="glass-card" style={{
        marginBottom: '32px',
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))',
        border: '1px solid rgba(16, 185, 129, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '15px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)'
          }}>
            <Shield size={32} color="white" />
          </div>
          <div>
            <h1 style={{ 
              fontSize: '28px', 
              fontWeight: 'bold',
              color: '#e2e8f0',
              marginBottom: '4px'
            }}>
              AI Plagiarism Checker
            </h1>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              Check if your project is similar to existing projects in our database
            </p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <div className="glass-card" style={{ marginBottom: '32px' }}>
        <h2 style={{ 
          fontSize: '20px', 
          fontWeight: 'bold',
          color: '#e2e8f0',
          marginBottom: '20px'
        }}>
          Enter Project Details
        </h2>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block',
            marginBottom: '12px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#e2e8f0'
          }}>
            GitHub Repository URL
          </label>
          <input
            type="text"
            value={projectUrl}
            onChange={(e) => setProjectUrl(e.target.value)}
            placeholder="https://github.com/username/repository"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px 16px',
              background: 'rgba(30, 41, 59, 0.5)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '10px',
              color: '#e2e8f0',
              fontSize: '15px'
            }}
          />
        </div>

        <button
          onClick={handleCheck}
          disabled={!projectUrl.trim() || loading}
          style={{
            width: '100%',
            padding: '14px',
            background: projectUrl.trim() && !loading 
              ? 'linear-gradient(135deg, #10b981, #059669)' 
              : 'rgba(148, 163, 184, 0.2)',
            border: 'none',
            borderRadius: '10px',
            color: 'white',
            fontSize: '16px',
            fontWeight: '600',
            cursor: projectUrl.trim() && !loading ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            transition: 'all 0.3s'
          }}
        >
          {loading ? (
            <>
              <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
              Checking...
            </>
          ) : (
            <>
              <Search size={20} />
              Check for Plagiarism
            </>
          )}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div>
          {/* Score Card */}
          <div className="glass-card" style={{
            marginBottom: '24px',
            background: `linear-gradient(135deg, ${getScoreColor(result.score)}15, ${getScoreColor(result.score)}05)`,
            border: `2px solid ${getScoreColor(result.score)}40`
          }}>
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{
                width: '120px',
                height: '120px',
                margin: '0 auto 20px',
                borderRadius: '50%',
                border: `8px solid ${getScoreColor(result.score)}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <div>
                  <div style={{ 
                    fontSize: '36px', 
                    fontWeight: 'bold',
                    color: getScoreColor(result.score)
                  }}>
                    {result.score}%
                  </div>
                  <div style={{ 
                    fontSize: '12px', 
                    color: '#94a3b8',
                    marginTop: '4px'
                  }}>
                    Similarity
                  </div>
                </div>
              </div>

              <h2 style={{ 
                fontSize: '24px', 
                fontWeight: 'bold',
                color: getScoreColor(result.score),
                marginBottom: '8px'
              }}>
                {getScoreLabel(result.score)}
              </h2>

              <p style={{ fontSize: '14px', color: '#94a3b8' }}>
                {result.score < 30 && 'Your project appears to be original! Great work! 🎉'}
                {result.score >= 30 && result.score < 60 && 'Some similarities detected. Review the matches below.'}
                {result.score >= 60 && 'High similarity detected. Please review carefully.'}
              </p>
            </div>
          </div>

          {/* Analysis Details */}
          <div className="glass-card" style={{ marginBottom: '24px' }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: 'bold',
              color: '#e2e8f0',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <BarChart3 size={20} color="#3b82f6" />
              Analysis Details
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px'
            }}>
              <div style={{
                padding: '16px',
                background: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                borderRadius: '8px'
              }}>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>
                  Projects Compared
                </div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
                  {result.compared}
                </div>
              </div>

              <div style={{
                padding: '16px',
                background: 'rgba(139, 92, 246, 0.1)',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                borderRadius: '8px'
              }}>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>
                  Matches Found
                </div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6' }}>
                  {result.matches?.length || 0}
                </div>
              </div>
            </div>
          </div>

          {/* Similar Projects */}
          {result.matches && result.matches.length > 0 && (
            <div className="glass-card">
              <h3 style={{ 
                fontSize: '18px', 
                fontWeight: 'bold',
                color: '#e2e8f0',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <FileText size={20} color="#f59e0b" />
                Similar Projects Found
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {result.matches.map((match, index) => (
                  <div key={index} style={{
                    padding: '16px',
                    background: 'rgba(245, 158, 11, 0.05)',
                    border: '1px solid rgba(245, 158, 11, 0.2)',
                    borderRadius: '10px'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'start',
                      marginBottom: '8px'
                    }}>
                      <h4 style={{ 
                        fontSize: '16px', 
                        fontWeight: '600',
                        color: '#e2e8f0'
                      }}>
                        {match.title}
                      </h4>
                      <span style={{
                        padding: '4px 12px',
                        background: 'rgba(245, 158, 11, 0.2)',
                        border: '1px solid rgba(245, 158, 11, 0.3)',
                        borderRadius: '12px',
                        fontSize: '12px',
                        color: '#fbbf24',
                        fontWeight: '600'
                      }}>
                        {match.similarity}% match
                      </span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#94a3b8' }}>
                      {match.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}