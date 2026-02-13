import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function GET() {
  try {
    // Fetch top projects by views
    const projects = await prisma.project.findMany({
      orderBy: {
        views: 'desc'
      },
      take: 10,
      select: {
        id: true,
        title: true,
        description: true,
        githubUrl: true,
        techStack: true,
        views: true,
        downloads: true,
        createdAt: true
      }
    })
    
    // Fetch top books by views
    const books = await prisma.book.findMany({
      orderBy: {
        views: 'desc'
      },
      take: 10,
      select: {
        id: true,
        title: true,
        author: true,
        description: true,
        fileUrl: true,
        category: true,
        views: true,
        createdAt: true
      }
    })
    
    // Fetch top videos by views
    const videos = await prisma.video.findMany({
      orderBy: {
        views: 'desc'
      },
      take: 10,
      select: {
        id: true,
        title: true,
        description: true,
        videoUrl: true,
        category: true,
        duration: true,
        views: true,
        createdAt: true
      }
    })
    
    return NextResponse.json({
      success: true,
      data: {
        projects,
        books,
        videos
      }
    })
    
  } catch (error) {
    console.error('Trending API Error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to fetch trending data' 
      },
      { status: 500 }
    )
  }
}