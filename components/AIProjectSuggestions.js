'use client'

import { useState } from 'react'
import { 
  Lightbulb, 
  Sparkles,
  Code,
  Zap,
  Target,
  Loader2,
  CheckCircle,
  ArrowRight,
  Github
} from 'lucide-react'

export default function AIProjectSuggestions() {
  const [skillLevel, setSkillLevel] = useState('beginner')
  const [techStack, setTechStack] = useState('react')
  const [projectType, setProjectType] = useState('web')
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    setLoading(true)
    
    try {
      const response = await fetch('/api/ai/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillLevel,
          techStack,
          projectType
        })
      })

      const data = await response.json()

      if (data.success) {
        setSuggestions(data.suggestions)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div className="glass-card" style={{
        marginBottom: '32px',
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1))',
        border: '1px solid rgba(139, 92, 246, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '15px',
            background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 25px rgba(139, 92, 246, 0.4)'
          }}>
            <Lightbulb size={32} color="white" />
          </div>
          <div>
            <h1 style={{ 
              fontSize: '28px', 
              fontWeight: 'bold',
              color: '#e2e8f0',
              marginBottom: '4px'
            }}>
              AI Project Suggestions
            </h1>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              Get personalized project ideas based on your skills and interests
            </p>
          </div>
        </div>
      </div>

      {/* Settings Form */}
      <div className="glass-card" style={{ marginBottom: '32px' }}>
        <h2 style={{ 
          fontSize: '20px', 
          fontWeight: 'bold',
          color: '#e2e8f0',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Target size={20} color="#8b5cf6" />
          Tell Us About Yourself
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
          marginBottom: '24px'
        }}>
          {/* Skill Level */}
          <div>
            <label style={{ 
              display: 'block',
              marginBottom: '12px',
              fontSize: '14px',
              fontWeight: '600',
              color: '#e2e8f0'
            }}>
              Skill Level
            </label>
            <select
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '10px',
                color: '#e2e8f0',
                fontSize: '15px',
                cursor: 'pointer'
              }}
            >
              <option value="beginner">🌱 Beginner</option>
              <option value="intermediate">🚀 Intermediate</option>
              <option value="advanced">⭐ Advanced</option>
            </select>
          </div>

          {/* Tech Stack */}
          <div>
            <label style={{ 
              display: 'block',
              marginBottom: '12px',
              fontSize: '14px',
              fontWeight: '600',
              color: '#e2e8f0'
            }}>
              Preferred Tech Stack
            </label>
            <select
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '10px',
                color: '#e2e8f0',
                fontSize: '15px',
                cursor: 'pointer'
              }}
            >
              <option value="react">React / Next.js</option>
              <option value="vue">Vue / Nuxt</option>
              <option value="angular">Angular</option>
              <option value="node">Node.js / Express</option>
              <option value="python">Python / Django</option>
              <option value="mobile">React Native / Flutter</option>
            </select>
          </div>

          {/* Project Type */}
          <div>
            <label style={{ 
              display: 'block',
              marginBottom: '12px',
              fontSize: '14px',
              fontWeight: '600',
              color: '#e2e8f0'
            }}>
              Project Type
            </label>
            <select
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '10px',
                color: '#e2e8f0',
                fontSize: '15px',
                cursor: 'pointer'
              }}
            >
              <option value="web">🌐 Web App</option>
              <option value="mobile">📱 Mobile App</option>
              <option value="api">🔌 API / Backend</option>
              <option value="fullstack">🎯 Full Stack</option>
              <option value="tool">🛠️ CLI Tool</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            width: '100%',
            padding: '16px',
            background: loading 
              ? 'rgba(148, 163, 184, 0.2)' 
              : 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
            border: 'none',
            borderRadius: '12px',
            color: 'white',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            transition: 'all 0.3s',
            boxShadow: loading ? 'none' : '0 4px 15px rgba(139, 92, 246, 0.3)'
          }}
        >
          {loading ? (
            <>
              <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
              Generating Ideas...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Project Ideas
            </>
          )}
        </button>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#e2e8f0',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <Zap size={24} color="#f59e0b" />
            Your Personalized Project Ideas
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '24px'
          }}>
            {suggestions.map((project, index) => (
              <div key={index} className="glass-card neon-border" style={{
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  padding: '6px 12px',
                  background: 'rgba(139, 92, 246, 0.2)',
                  border: '1px solid rgba(139, 92, 246, 0.4)',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#a78bfa'
                }}>
                  {project.difficulty}
                </div>

                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                  fontSize: '24px'
                }}>
                  {project.emoji}
                </div>

                <h3 style={{ 
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: '#e2e8f0',
                  marginBottom: '12px'
                }}>
                  {project.title}
                </h3>

                <p style={{ 
                  fontSize: '14px',
                  color: '#94a3b8',
                  lineHeight: '1.6',
                  marginBottom: '16px'
                }}>
                  {project.description}
                </p>

                <div style={{ marginBottom: '16px' }}>
                  <p style={{ 
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#e2e8f0',
                    marginBottom: '8px'
                  }}>
                    Key Features:
                  </p>
                  <ul style={{ 
                    fontSize: '13px',
                    color: '#94a3b8',
                    paddingLeft: '20px',
                    lineHeight: '1.8'
                  }}>
                    {project.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '16px'
                }}>
                  {project.technologies.map((tech, i) => (
                    <span key={i} style={{
                      padding: '4px 12px',
                      background: 'rgba(59, 130, 246, 0.1)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '6px',
                      fontSize: '12px',
                      color: '#60a5fa',
                      fontWeight: '500'
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>

                <button style={{
                  width: '100%',
                  padding: '12px',
                  background: 'rgba(139, 92, 246, 0.1)',
                  border: '1px solid rgba(139, 92, 246, 0.3)',
                  borderRadius: '8px',
                  color: '#a78bfa',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'rgba(139, 92, 246, 0.2)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)'
                }}
                >
                  <Github size={16} />
                  Start Building
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}