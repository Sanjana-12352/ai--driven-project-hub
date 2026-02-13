import Link from 'next/link'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function HomePage() {
  const { userId } = await auth()
  
  // If user is already signed in, redirect to dashboard
  if (userId) {
    redirect('/dashboard')
  }
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
        Welcome to Project Hub 🚀
      </h1>
      
      <p style={{ fontSize: '20px', maxWidth: '600px', marginBottom: '40px' }}>
        Upload your GitHub projects, share inspiring books, 
        and career guidance videos. Get AI-powered insights, 
        plagiarism checks, and code reviews!
      </p>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link href="/sign-in">
          <button style={{ 
            padding: '15px 30px', 
            fontSize: '18px',
            background: '#0070f3', 
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            Sign In
          </button>
        </Link>
        
        <Link href="/sign-up">
          <button style={{ 
            padding: '15px 30px', 
            fontSize: '18px',
            background: '#fff', 
            color: '#0070f3',
            border: '2px solid #0070f3',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            Sign Up
          </button>
        </Link>
      </div>
    </div>
  )
}