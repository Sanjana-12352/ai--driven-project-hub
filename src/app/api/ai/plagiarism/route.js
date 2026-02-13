import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import OpenAI from 'openai'

const prisma = new PrismaClient()
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(request) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const { projectUrl } = await request.json()
    
    // Extract repo name from URL
    const repoName = projectUrl.split('/').pop()?.replace('.git', '') || 'Unknown'
    
    // Get all existing projects
    const existingProjects = await prisma.project.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        githubUrl: true,
        techStack: true
      }
    })
    
    // Simple similarity check
    let highestSimilarity = 0
    let matches = []
    
    for (const project of existingProjects) {
      if (project.githubUrl === projectUrl) continue // Skip same project
      
      const titleSimilarity = calculateSimilarity(
        repoName.toLowerCase(),
        project.title.toLowerCase()
      )
      
      if (titleSimilarity > 0.3) {
        const score = Math.round(titleSimilarity * 100)
        if (score > highestSimilarity) {
          highestSimilarity = score
        }
        
        matches.push({
          title: project.title,
          similarity: score,
          reason: `Similar project name and structure detected`
        })
      }
    }
    
    // Sort matches by similarity
    matches.sort((a, b) => b.similarity - a.similarity)
    matches = matches.slice(0, 5) // Top 5 matches
    
    return NextResponse.json({
      success: true,
      result: {
        score: highestSimilarity,
        compared: existingProjects.length,
        matches: matches
      }
    })
    
  } catch (error) {
    console.error('Plagiarism Check Error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to check plagiarism' 
      },
      { status: 500 }
    )
  }
}

// Levenshtein distance algorithm for string similarity
function calculateSimilarity(str1, str2) {
  const longer = str1.length > str2.length ? str1 : str2
  const shorter = str1.length > str2.length ? str2 : str1
  
  if (longer.length === 0) return 1.0
  
  const editDistance = getEditDistance(longer, shorter)
  return (longer.length - editDistance) / longer.length
}

function getEditDistance(str1, str2) {
  const matrix = []
  
  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i]
  }
  
  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j
  }
  
  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        )
      }
    }
  }
  
  return matrix[str2.length][str1.length]
}