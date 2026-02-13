'use client'

import Link from 'next/link'
import { useState } from 'react'
import { 
  FolderGit2, 
  BookOpen, 
  Video, 
  TrendingUp,
  Eye,
  ArrowRight,
  Sparkles,
  Clock,
  Star,
  Zap,
  Award,
  Activity,
  Plus,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Upload,
  Target,
  Users,
  Rocket,
  Lightbulb,
  Code,
  Brain,
  Shield,
  Flame,
  Crown
} from 'lucide-react'

export default function DashboardContent({ user }) {
  const [openFaq, setOpenFaq] = useState(null)

  const stats = [
    {
      title: 'Projects',
      count: 0,
      icon: FolderGit2,
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
      change: '+0%',
      subtitle: 'Uploaded'
    },
    {
      title: 'Books',
      count: 0,
      icon: BookOpen,
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      change: '+0%',
      subtitle: 'Shared'
    },
    {
      title: 'Videos',
      count: 0,
      icon: Video,
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
      change: '+0%',
      subtitle: 'Posted'
    },
    {
      title: 'Views',
      count: '0',
      icon: Eye,
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      change: '+0%',
      subtitle: 'Total'
    }
  ]
  
  const quickActions = [
    {
      title: 'Upload Project',
      description: 'Share your GitHub repository',
      icon: FolderGit2,
      color: '#3b82f6',
      link: '/dashboard/upload-project',
      badge: 'Popular'
    },
    {
      title: 'Upload Book',
      description: 'Inspire with knowledge',
      icon: BookOpen,
      color: '#10b981',
      link: '/dashboard/upload-book',
      badge: null
    },
    {
      title: 'Upload Video',
      description: 'Share career guidance',
      icon: Video,
      color: '#f59e0b',
      link: '/dashboard/upload-video',
      badge: null
    },
    {
      title: 'AI Suggestions',
      description: 'Get project ideas',
      icon: Lightbulb,
      color: '#8b5cf6',
      link: '/dashboard/ai-suggestions',
      badge: 'AI'
    }
  ]

  const aiFeatures = [
    {
      icon: Brain,
      title: 'AI Chatbot',
      description: 'Get instant answers to your coding questions',
      link: '/dashboard/ai-chat',
      color: '#3b82f6'
    },
    {
      icon: Lightbulb,
      title: 'Project Ideas',
      description: 'Personalized suggestions based on your skills',
      link: '/dashboard/ai-suggestions',
      color: '#8b5cf6'
    },
    {
      icon: Shield,
      title: 'Plagiarism Check',
      description: 'Ensure your work is original',
      link: '/dashboard/plagiarism-check',
      color: '#10b981'
    },
    {
      icon: Flame,
      title: 'Trending',
      description: 'See what\'s hot in the community',
      link: '/dashboard/trending',
      color: '#ef4444'
    }
  ]

  const faqs = [
    {
      question: "How do I upload a project?",
      answer: "Click on 'Upload Project' button, paste your GitHub repository URL, add a title and description, then submit. Our AI will automatically analyze your code and provide insights."
    },
    {
      question: "What types of content can I share?",
      answer: "You can share three types of content: GitHub projects (any public repository), Books (PDF links or resources that changed your mindset), and Videos (career guidance, tutorials, or educational content)."
    },
    {
      question: "How does the AI plagiarism check work?",
      answer: "When you upload a project, our AI compares your code with existing projects in the database using similarity algorithms. You'll receive a plagiarism score and detailed analysis."
    },
    {
      question: "Can I edit or delete my uploads?",
      answer: "Yes! Navigate to your Projects, Books, or Videos page, and you'll find edit and delete buttons on each item. Changes are saved instantly."
    },
    {
      question: "What are AI project suggestions?",
      answer: "Based on your uploaded projects and skill level, our AI recommends new project ideas, learning resources, and technologies to explore to advance your career."
    },
    {
      question: "How do I track my progress?",
      answer: "Your dashboard shows real-time stats including project views, books read, videos watched, and learning hours. Visit the Analytics section for detailed insights."
    }
  ]

  return (
    <div>
      {/* Epic Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '24px',
        padding: '0',
        marginBottom: '40px',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '450px'
      }}>
        {/* Animated Background Shapes */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
          animation: 'float 6s ease-in-out infinite'
        }} />
        
        {/* Geometric Patterns */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            linear-gradient(30deg, rgba(255, 255, 255, 0.05) 12%, transparent 12.5%, transparent 87%, rgba(255, 255, 255, 0.05) 87.5%, rgba(255, 255, 255, 0.05)),
            linear-gradient(150deg, rgba(255, 255, 255, 0.05) 12%, transparent 12.5%, transparent 87%, rgba(255, 255, 255, 0.05) 87.5%, rgba(255, 255, 255, 0.05))
          `,
          backgroundSize: '80px 140px'
        }} />

        {/* Content */}
        <div style={{ 
          position: 'relative', 
          zIndex: 1,
          padding: '60px 50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '450px'
        }}>
          <div style={{ maxWidth: '600px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 20px',
              background: 'rgba(255, 255, 255, 0.15)',
              borderRadius: '30px',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '20px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <Crown size={16} color="gold" />
              <span style={{ color: 'white' }}>Welcome Back, {user?.firstName}!</span>
            </div>

            <h1 style={{ 
              fontSize: '56px', 
              fontWeight: 'bold',
              marginBottom: '24px',
              color: 'white',
              lineHeight: '1.1',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
            }}>
              Build. Learn.<br/>
              <span style={{
                background: 'linear-gradient(90deg, #ffd700, #ffed4e)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: 'none'
              }}>
                Grow Together.
              </span>
            </h1>
            
            <p style={{ 
              fontSize: '20px', 
              color: 'rgba(255, 255, 255, 0.95)',
              marginBottom: '40px',
              lineHeight: '1.7',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
            }}>
              Share your projects, discover inspiring resources, and unlock your potential with AI-powered insights.
            </p>
            
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link href="/dashboard/upload-project">
                <button style={{
                  padding: '18px 36px',
                  background: 'white',
                  color: '#667eea',
                  border: 'none',
                  borderRadius: '14px',
                  fontSize: '17px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.3s',
                  transform: 'translateY(0)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.4)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)'
                }}
                >
                  <Rocket size={22} />
                  Start Building
                </button>
              </Link>

              <Link href="/dashboard/ai-chat">
                <button style={{
                  padding: '18px 36px',
                  background: 'rgba(255, 255, 255, 0.15)',
                  color: 'white',
                  border: '2px solid white',
                  borderRadius: '14px',
                  fontSize: '17px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'white'
                  e.currentTarget.style.color = '#667eea'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'
                  e.currentTarget.style.color = 'white'
                }}
                >
                  <Sparkles size={22} />
                  Ask AI
                </button>
              </Link>
            </div>
          </div>

          {/* 3D Illustration */}
          <div style={{
            width: '380px',
            height: '380px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '120px',
              animation: 'float 3s ease-in-out infinite',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
            }}>
              🚀
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          right: '-100px',
          top: '-100px',
          width: '400px',
          height: '400px',
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: '50%',
          filter: 'blur(80px)'
        }} />
        <div style={{
          position: 'absolute',
          left: '-80px',
          bottom: '-80px',
          width: '350px',
          height: '350px',
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: '50%',
          filter: 'blur(70px)'
        }} />
      </div>
      
      {/* Supercharged Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '24px',
        marginBottom: '40px'
      }}>
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Link key={index} href={'/dashboard/' + stat.title.toLowerCase()}>
              <div className="glass-card" style={{
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                borderRadius: '20px',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: 'translateY(0)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = `0 20px 40px ${stat.color}40`
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)'
              }}
              >
                {/* Animated Background */}
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-50%',
                  width: '200%',
                  height: '200%',
                  background: `radial-gradient(circle, ${stat.color}20, transparent)`,
                  animation: 'rotate 10s linear infinite'
                }} />
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'start',
                    marginBottom: '24px'
                  }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '16px',
                      background: stat.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 8px 24px ${stat.color}60`
                    }}>
                      <Icon size={28} color="white" />
                    </div>
                    
                    <div style={{
                      padding: '6px 14px',
                      borderRadius: '20px',
                      background: stat.change.startsWith('+') ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                      border: `1px solid ${stat.change.startsWith('+') ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
                      fontSize: '13px',
                      color: stat.change.startsWith('+') ? '#10b981' : '#ef4444',
                      fontWeight: '700'
                    }}>
                      {stat.change}
                    </div>
                  </div>
                  
                  <h3 style={{ 
                    fontSize: '42px', 
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    color: '#e2e8f0',
                    lineHeight: '1'
                  }}>
                    {stat.count}
                  </h3>
                  <p style={{ fontSize: '15px', color: '#94a3b8', fontWeight: '600', marginBottom: '4px' }}>
                    {stat.title}
                  </p>
                  <p style={{ fontSize: '13px', color: '#64748b' }}>
                    {stat.subtitle}
                  </p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
      
      {/* Quick Actions - Modern Cards */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#e2e8f0' }}>
            Quick Actions
          </h2>
          <Zap size={28} color="#f59e0b" />
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <Link key={index} href={action.link}>
                <div style={{
                  padding: '28px',
                  background: `linear-gradient(135deg, ${action.color}12, ${action.color}05)`,
                  border: `2px solid ${action.color}30`,
                  borderRadius: '18px',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)'
                  e.currentTarget.style.borderColor = action.color
                  e.currentTarget.style.boxShadow = `0 12px 35px ${action.color}50`
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'
                  e.currentTarget.style.borderColor = `${action.color}30`
                  e.currentTarget.style.boxShadow = 'none'
                }}
                >
                  {action.badge && (
                    <div style={{
                      position: 'absolute',
                      top: '16px',
                      right: '16px',
                      padding: '4px 12px',
                      background: action.color,
                      borderRadius: '20px',
                      fontSize: '11px',
                      fontWeight: '700',
                      color: 'white',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {action.badge}
                    </div>
                  )}
                  
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    background: action.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                    boxShadow: `0 8px 20px ${action.color}60`
                  }}>
                    <Icon size={32} color="white" />
                  </div>
                  
                  <h3 style={{ fontSize: '19px', fontWeight: '700', marginBottom: '8px', color: '#e2e8f0' }}>
                    {action.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '16px' }}>
                    {action.description}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: action.color,
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    Get Started
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* AI Features Showcase */}
      <div className="glass-card" style={{
        marginBottom: '40px',
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08), rgba(59, 130, 246, 0.08))',
        border: '2px solid rgba(139, 92, 246, 0.3)',
        borderRadius: '24px',
        padding: '40px'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 24px',
            background: 'rgba(139, 92, 246, 0.15)',
            borderRadius: '30px',
            marginBottom: '16px'
          }}>
            <Sparkles size={20} color="#a78bfa" />
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '1px' }}>
              AI Powered
            </span>
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '12px' }}>
            Supercharge Your Development
          </h2>
          <p style={{ fontSize: '16px', color: '#94a3b8', maxWidth: '600px', margin: '0 auto' }}>
            Leverage cutting-edge AI to accelerate your learning and build better projects
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px'
        }}>
          {aiFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Link key={index} href={feature.link}>
                <div style={{
                  padding: '28px',
                  background: 'rgba(30, 41, 59, 0.6)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  textAlign: 'center'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.background = `${feature.color}15`
                  e.currentTarget.style.borderColor = `${feature.color}50`
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.background = 'rgba(30, 41, 59, 0.6)'
                  e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.2)'
                }}
                >
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    background: `${feature.color}20`,
                    border: `2px solid ${feature.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px'
                  }}>
                    <Icon size={28} color={feature.color} />
                  </div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '8px', color: '#e2e8f0' }}>
                    {feature.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.5' }}>
                    {feature.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* FAQ Section - Cleaner Design */}
      <div className="glass-card" style={{ 
        marginBottom: '40px',
        borderRadius: '24px'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center',
          gap: '12px',
          marginBottom: '28px'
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
            <Sparkles size={24} color="white" />
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#e2e8f0' }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((faq, index) => (
            <div key={index} style={{
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '14px',
              overflow: 'hidden',
              transition: 'all 0.3s'
            }}>
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                style={{
                  width: '100%',
                  padding: '22px',
                  background: openFaq === index ? 'rgba(59, 130, 246, 0.08)' : 'transparent',
                  border: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                onMouseOver={(e) => {
                  if (openFaq !== index) {
                    e.currentTarget.style.background = 'rgba(59, 130, 246, 0.04)'
                  }
                }}
                onMouseOut={(e) => {
                  if (openFaq !== index) {
                    e.currentTarget.style.background = 'transparent'
                  }
                }}
              >
                <span style={{ 
                  fontSize: '16px', 
                  fontWeight: '600',
                  color: '#e2e8f0',
                  textAlign: 'left'
                }}>
                  {faq.question}
                </span>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: openFaq === index ? 'rgba(59, 130, 246, 0.2)' : 'rgba(148, 163, 184, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {openFaq === index ? (
                    <ChevronUp size={18} color="#3b82f6" />
                  ) : (
                    <ChevronDown size={18} color="#94a3b8" />
                  )}
                </div>
              </button>
              
              {openFaq === index && (
                <div style={{
                  padding: '0 22px 22px 22px',
                  color: '#94a3b8',
                  fontSize: '15px',
                  lineHeight: '1.7',
                  animation: 'fadeIn 0.3s ease-in'
                }}>
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  )
}