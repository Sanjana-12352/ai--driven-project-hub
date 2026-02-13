'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  FolderGit2, 
  Github, 
  Eye, 
  Download,
  Calendar,
  Plus,
  ExternalLink,
  Trash2,
  Edit
} from 'lucide-react'

export default function ProjectsList({ userId }) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects/list')
      const data = await response.json()
      
      if (data.success) {
        setProjects(data.projects)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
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
            border: '3px solid #3b82f6',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          Loading projects...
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
            My Projects
          </h1>
          <p style={{ fontSize: '16px', color: '#94a3b8' }}>
            {projects.length} {projects.length === 1 ? 'project' : 'projects'} uploaded
          </p>
        </div>
        
        <Link href="/dashboard/upload-project">
          <button className="btn-modern btn-primary" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Plus size={20} />
            New Project
          </button>
        </Link>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="glass-card" style={{
          padding: '60px 40px',
          textAlign: 'center'
        }}>
          <FolderGit2 size={64} color="#475569" style={{ margin: '0 auto 24px' }} />
          <h3 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#e2e8f0',
            marginBottom: '12px'
          }}>
            No projects yet
          </h3>
          <p style={{ 
            fontSize: '16px', 
            color: '#94a3b8',
            marginBottom: '24px'
          }}>
            Upload your first project to get started!
          </p>
          <Link href="/dashboard/upload-project">
            <button className="btn-modern btn-primary">
              Upload Project
            </button>
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '24px'
        }}>
          {projects.map((project) => (
            <div key={project.id} className="glass-card neon-border" style={{
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              position: 'relative'
            }}>
              {/* Project Header */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'start',
                  justifyContent: 'space-between',
                  marginBottom: '12px'
                }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <FolderGit2 size={24} color="white" />
                  </div>
                  
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{
                      padding: '6px',
                      background: 'rgba(59, 130, 246, 0.1)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      color: '#3b82f6'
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
                
                <h3 style={{ 
                  fontSize: '20px', 
                  fontWeight: 'bold',
                  color: '#e2e8f0',
                  marginBottom: '8px'
                }}>
                  {project.title || 'Untitled Project'}
                </h3>
                
                <p style={{ 
                  fontSize: '14px', 
                  color: '#94a3b8',
                  lineHeight: '1.6',
                  marginBottom: '16px',
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {project.description || 'No description provided'}
                </p>
              </div>

              {/* Tech Stack */}
              {project.techStack && project.techStack.length > 0 && (
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: '8px',
                  marginBottom: '16px'
                }}>
                  {project.techStack.slice(0, 4).map((tech, index) => (
                    <span key={index} style={{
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
                  {project.techStack.length > 4 && (
                    <span style={{
                      padding: '4px 12px',
                      background: 'rgba(148, 163, 184, 0.1)',
                      border: '1px solid rgba(148, 163, 184, 0.3)',
                      borderRadius: '6px',
                      fontSize: '12px',
                      color: '#94a3b8',
                      fontWeight: '500'
                    }}>
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>
              )}

              {/* Stats */}
              <div style={{
                display: 'flex',
                gap: '16px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(148, 163, 184, 0.2)',
                marginTop: 'auto'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Eye size={16} color="#94a3b8" />
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                    {project.views || 0}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Download size={16} color="#94a3b8" />
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                    {project.downloads || 0}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={16} color="#94a3b8" />
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                    {new Date(project.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* GitHub Link */}
              {project.githubUrl && (
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{
                    marginTop: '16px',
                    padding: '12px',
                    background: 'rgba(59, 130, 246, 0.1)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    color: '#3b82f6',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'
                  }}
                >
                  <Github size={18} />
                  View on GitHub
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