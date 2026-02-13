import { auth } from '@clerk/nextjs/server'
import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function POST(request) {
  try {
    // Check authentication
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    // Get request body
    const { title, githubUrl, description, techStack } = await request.json()
    
    // Save to database - accept everything as-is
    const project = await prisma.project.create({
      data: {
        title: title || 'Untitled Project',
        description: description || '',
        githubUrl: githubUrl || '',
        techStack: Array.isArray(techStack) ? techStack : [],
        userId: userId,
        views: 0,
        downloads: 0
      }
    })
    
    return NextResponse.json({
      success: true,
      project: project,
      message: 'Project uploaded successfully!'
    })
    
  } catch (error) {
    console.error('Upload Error:', error)
    return NextResponse.json(
      { error: 'Failed to upload project' },
      { status: 500 }
    )
  }
}