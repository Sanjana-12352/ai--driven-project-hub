import { auth } from '@clerk/nextjs/server'
import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function POST(request) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const { title, description, videoUrl, thumbnail, category, duration } = await request.json()
    
    const video = await prisma.video.create({
      data: {
        title: title || 'Untitled Video',
        description: description || '',
        videoUrl: videoUrl || '',
        thumbnail: thumbnail || '',
        category: category || '',
        duration: duration || null,
        userId: userId,
        views: 0
      }
    })
    
    return NextResponse.json({
      success: true,
      video: video,
      message: 'Video uploaded successfully!'
    })
    
  } catch (error) {
    console.error('Upload Error:', error)
    return NextResponse.json(
      { error: 'Failed to upload video' },
      { status: 500 }
    )
  }
}