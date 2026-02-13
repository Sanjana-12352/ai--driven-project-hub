'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  BookOpen, 
  Eye, 
  Calendar,
  Plus,
  ExternalLink,
  Trash2,
  Edit,
  User,
  Tag
} from 'lucide-react'

export default function BooksList({ userId }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      const response = await fetch('/api/books/list')
      const data = await response.json()
      
      if (data.success) {
        setBooks(data.books)
      }
    } catch (error) {
      console.error('Error fetching books:', error)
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
            border: '3px solid #10b981',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          Loading books...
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
            My Books
          </h1>
          <p style={{ fontSize: '16px', color: '#94a3b8' }}>
            {books.length} {books.length === 1 ? 'book' : 'books'} shared
          </p>
        </div>
        
        <Link href="/dashboard/upload-book">
          <button className="btn-modern" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: 'white',
            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
          }}>
            <Plus size={20} />
            Add Book
          </button>
        </Link>
      </div>

      {/* Books Grid */}
      {books.length === 0 ? (
        <div className="glass-card" style={{
          padding: '60px 40px',
          textAlign: 'center'
        }}>
          <BookOpen size={64} color="#475569" style={{ margin: '0 auto 24px' }} />
          <h3 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#e2e8f0',
            marginBottom: '12px'
          }}>
            No books yet
          </h3>
          <p style={{ 
            fontSize: '16px', 
            color: '#94a3b8',
            marginBottom: '24px'
          }}>
            Share your first book to inspire others!
          </p>
          <Link href="/dashboard/upload-book">
            <button className="btn-modern" style={{
              background: 'linear-gradient(135deg, #10b981, #059669)',
              color: 'white'
            }}>
              Upload Book
            </button>
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {books.map((book) => (
            <div key={book.id} className="glass-card neon-border" style={{
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Cover Image or Placeholder */}
              {book.coverImage ? (
                <div style={{
                  width: '100%',
                  height: '200px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  marginBottom: '16px',
                  background: `url(${book.coverImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }} />
              ) : (
                <div style={{
                  width: '100%',
                  height: '200px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '64px'
                }}>
                  📚
                </div>
              )}

              {/* Book Header */}
              <div style={{ marginBottom: '16px', flex: 1 }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'start',
                  justifyContent: 'space-between',
                  marginBottom: '12px'
                }}>
                  <h3 style={{ 
                    fontSize: '20px', 
                    fontWeight: 'bold',
                    color: '#e2e8f0',
                    flex: 1,
                    marginRight: '12px'
                  }}>
                    {book.title || 'Untitled Book'}
                  </h3>
                  
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{
                      padding: '6px',
                      background: 'rgba(16, 185, 129, 0.1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      color: '#10b981'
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
                
                {book.author && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '12px'
                  }}>
                    <User size={14} color="#94a3b8" />
                    <span style={{ fontSize: '14px', color: '#94a3b8' }}>
                      {book.author}
                    </span>
                  </div>
                )}
                
                {book.category && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '12px'
                  }}>
                    <Tag size={14} color="#10b981" />
                    <span style={{
                      fontSize: '12px',
                      padding: '4px 10px',
                      background: 'rgba(16, 185, 129, 0.1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '6px',
                      color: '#6ee7b7'
                    }}>
                      {book.category}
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
                  {book.description || 'No description provided'}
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
                    {book.views || 0}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={16} color="#94a3b8" />
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                    {new Date(book.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Download Link */}
              {book.fileUrl && (
                <a 
                  href={book.fileUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{
                    marginTop: '16px',
                    padding: '12px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    color: '#10b981',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(16, 185, 129, 0.2)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'
                  }}
                >
                  <BookOpen size={18} />
                  Read Book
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